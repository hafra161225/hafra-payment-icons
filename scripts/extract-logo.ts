import sharp from "sharp";
import { existsSync } from "node:fs";
import { join } from "node:path";

const ASSETS_DIR = join(process.cwd(), "src", "assets");

/** Providers that keep full brand colors (circle + accent) in icon.png. */
const BRAND_COLOR_PROVIDERS = new Set(["nbs"]);

/** Minimum color distance from background to count as logo. */
const LOGO_DISTANCE = 38;

function colorDistance(
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number,
): number {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

function saturation(r: number, g: number, b: number): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

function luminance(r: number, g: number, b: number): number {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function sampleBackground(
  data: Buffer,
  width: number,
  height: number,
  channels: number,
): [number, number, number] {
  const patch = Math.max(2, Math.floor(Math.min(width, height) * 0.04));
  const corners: [number, number][] = [
    [0, 0],
    [width - patch, 0],
    [0, height - patch],
    [width - patch, height - patch],
  ];

  const samples: [number, number, number][] = [];

  for (const [cx, cy] of corners) {
    for (let dy = 0; dy < patch; dy++) {
      for (let dx = 0; dx < patch; dx++) {
        const i = ((cy + dy) * width + (cx + dx)) * channels;
        samples.push([data[i]!, data[i + 1]!, data[i + 2]!]);
      }
    }
  }

  const rs = samples.map((s) => s[0]).sort((a, b) => a - b);
  const gs = samples.map((s) => s[1]).sort((a, b) => a - b);
  const bs = samples.map((s) => s[2]).sort((a, b) => a - b);
  const mid = Math.floor(samples.length / 2);

  return [rs[mid]!, gs[mid]!, bs[mid]!];
}

function isBackgroundPixel(
  r: number,
  g: number,
  b: number,
  bgR: number,
  bgG: number,
  bgB: number,
): boolean {
  const dist = colorDistance(r, g, b, bgR, bgG, bgB);
  if (dist < LOGO_DISTANCE) return true;

  const bgLum = luminance(bgR, bgG, bgB);
  const lum = luminance(r, g, b);
  const sat = saturation(r, g, b);

  if (bgLum > 0.85 && lum > 0.88 && sat < 0.12) return true;
  if (bgLum < 0.15 && lum < 0.18 && sat < 0.12) return true;

  return false;
}

async function loadSourceBuffer(sourcePath: string) {
  const meta = await sharp(sourcePath).metadata();
  const minSide = Math.min(meta.width ?? 0, meta.height ?? 0);

  let pipeline = sharp(sourcePath).ensureAlpha();
  const TARGET_MIN = 512;
  if (minSide > 0 && minSide < TARGET_MIN) {
    const scale = TARGET_MIN / minSide;
    pipeline = pipeline.resize(
      Math.round((meta.width ?? 0) * scale),
      Math.round((meta.height ?? 0) * scale),
      { kernel: sharp.kernel.lanczos3 },
    );
  }

  return pipeline.raw().toBuffer({ resolveWithObject: true });
}

/**
 * Full-color logo on transparent background — preserves brand colors.
 */
export async function extractLogoColor(
  sourcePath: string,
  outputPath: string,
): Promise<void> {
  const { data, info } = await loadSourceBuffer(sourcePath);
  const { width, height, channels } = info;
  const out = Buffer.alloc(width * height * 4);
  const [bgR, bgG, bgB] = sampleBackground(data, width, height, channels);

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i]!;
    const g = data[i + 1]!;
    const b = data[i + 2]!;
    const outIdx = (i / channels) * 4;

    if (isBackgroundPixel(r, g, b, bgR, bgG, bgB)) {
      out[outIdx + 3] = 0;
      continue;
    }

    const dist = colorDistance(r, g, b, bgR, bgG, bgB);
    const alpha = Math.min(
      255,
      Math.round(((dist - LOGO_DISTANCE) / (200 - LOGO_DISTANCE)) * 255),
    );

    out[outIdx] = r;
    out[outIdx + 1] = g;
    out[outIdx + 2] = b;
    out[outIdx + 3] = alpha;
  }

  await sharp(out, { raw: { width, height, channels: 4 } })
    .trim()
    .png()
    .toFile(outputPath);
}

/**
 * Black silhouette mask on transparent background — for CSS mask coloring.
 */
export async function extractLogoMask(
  sourcePath: string,
  outputPath: string,
): Promise<void> {
  const { data, info } = await loadSourceBuffer(sourcePath);
  const { width, height, channels } = info;
  const out = Buffer.alloc(width * height * 4);
  const [bgR, bgG, bgB] = sampleBackground(data, width, height, channels);

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i]!;
    const g = data[i + 1]!;
    const b = data[i + 2]!;
    const outIdx = (i / channels) * 4;

    if (isBackgroundPixel(r, g, b, bgR, bgG, bgB)) {
      out[outIdx + 3] = 0;
      continue;
    }

    const dist = colorDistance(r, g, b, bgR, bgG, bgB);
    const alpha = Math.min(
      255,
      Math.round(((dist - LOGO_DISTANCE) / (200 - LOGO_DISTANCE)) * 255),
    );

    out[outIdx] = 0;
    out[outIdx + 1] = 0;
    out[outIdx + 2] = 0;
    out[outIdx + 3] = alpha;
  }

  await sharp(out, { raw: { width, height, channels: 4 } })
    .trim()
    .png()
    .toFile(outputPath);
}

export async function extractAllLogos(): Promise<string[]> {
  if (!existsSync(ASSETS_DIR)) return [];

  const { readdirSync } = await import("node:fs");
  const processed: string[] = [];

  for (const entry of readdirSync(ASSETS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const id = entry.name;
    const source = join(ASSETS_DIR, id, "icon-source.png");
    const legacy = join(ASSETS_DIR, id, "icon.png");
    const output = join(ASSETS_DIR, id, "icon.png");
    const maskOutput = join(ASSETS_DIR, id, "icon-mask.png");

    if (existsSync(source)) {
      if (BRAND_COLOR_PROVIDERS.has(id)) {
        await extractLogoColor(source, output);
        await extractLogoMask(source, maskOutput);
        console.log(`  extracted brand + mask: ${id}`);
      } else {
        await extractLogoMask(source, output);
        console.log(`  extracted logo: ${id}`);
      }
      processed.push(id);
    } else if (existsSync(legacy)) {
      const tempSource = join(ASSETS_DIR, id, "icon-source.png");
      if (!existsSync(tempSource)) {
        const { copyFileSync } = await import("node:fs");
        copyFileSync(legacy, tempSource);
        if (BRAND_COLOR_PROVIDERS.has(id)) {
          await extractLogoColor(tempSource, output);
          await extractLogoMask(tempSource, maskOutput);
        } else {
          await extractLogoMask(tempSource, output);
        }
        processed.push(id);
        console.log(`  migrated + extracted logo: ${id}`);
      }
    }
  }

  return processed;
}

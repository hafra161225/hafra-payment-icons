import { defineConfig } from "tsup";
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function copyAssets(srcDir: string, destDir: string) {
  if (!existsSync(srcDir)) return;
  mkdirSync(destDir, { recursive: true });
  for (const entry of readdirSync(srcDir)) {
    const srcPath = join(srcDir, entry);
    const destPath = join(destDir, entry);
    if (statSync(srcPath).isDirectory()) {
      copyAssets(srcPath, destPath);
    } else if (/\.(png|svg|webp)$/i.test(entry)) {
      copyFileSync(srcPath, destPath);
    }
  }
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react"],
  loader: {
    ".png": "dataurl",
    ".svg": "dataurl",
  },
  onSuccess: async () => {
    copyAssets("src/assets", "dist/assets");
  },
});

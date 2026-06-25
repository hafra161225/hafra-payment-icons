import type { ColorMode, ProviderId } from "./types";
import { iconRegistry, iconMaskRegistry } from "./icons-registry";

export function getIconSrc(
  provider: ProviderId,
  colorMode: ColorMode = "monochrome",
): string | undefined {
  const useMask = colorMode === "monochrome" || colorMode === "tint";
  if (useMask && iconMaskRegistry[provider]) {
    return iconMaskRegistry[provider];
  }
  return iconRegistry[provider];
}

export function hasIcon(provider: ProviderId): boolean {
  return provider in iconRegistry;
}

import type { CSSProperties } from "react";
import { getProvider } from "./catalog";
import { PaidIcon } from "./PaidIcon";
import type { PaidIconWithTextProps, TextPosition } from "./types";

function layoutStyles(
  textPosition: TextPosition,
  gap: number,
): CSSProperties {
  if (textPosition === "bottom") {
    return {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      gap,
    };
  }

  return {
    display: "inline-flex",
    flexDirection: "row",
    alignItems: "center",
    gap,
  };
}

export function PaidIconWithText({
  provider,
  size = 32,
  color = "currentColor",
  colorMode,
  backgroundColor,
  textColor,
  textPosition = "right",
  gap = 8,
  shortLabel = false,
  label,
  fontSize,
  className,
  style,
  title,
  "aria-label": ariaLabel,
}: PaidIconWithTextProps) {
  const meta = getProvider(provider);
  const resolvedMode = colorMode === "tint" ? "monochrome" : (colorMode ?? meta.defaultColorMode ?? "monochrome");
  const displayLabel =
    label ?? (shortLabel ? (meta.shortName ?? meta.name) : meta.name);
  const resolvedTextColor =
    textColor ?? (resolvedMode === "monochrome" || resolvedMode === "tint" ? color : "currentColor");
  const resolvedFontSize = fontSize ?? Math.max(12, size * 0.4);

  return (
    <span
      className={className}
      style={{ ...layoutStyles(textPosition, gap), ...style }}
      title={title ?? meta.name}
    >
      <PaidIcon
        provider={provider}
        size={size}
        color={color}
        colorMode={colorMode}
        backgroundColor={backgroundColor}
        aria-label={ariaLabel ?? displayLabel}
      />
      <span
        style={{
          color: resolvedTextColor,
          fontSize: resolvedFontSize,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 500,
          lineHeight: 1.2,
          whiteSpace: textPosition === "right" ? "nowrap" : "normal",
          textAlign: textPosition === "bottom" ? "center" : "left",
        }}
      >
        {displayLabel}
      </span>
    </span>
  );
}

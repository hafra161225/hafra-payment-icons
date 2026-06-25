import type { CSSProperties } from "react";
import { getProvider } from "./catalog";
import { getIconSrc } from "./icons";
import { buildIconStyles } from "./utils/styles";
import type { PaidIconProps } from "./types";

const FALLBACK_COLOR = "#1a1a1a";

export function PaidIcon({
  provider,
  size = 32,
  color = "currentColor",
  colorMode,
  backgroundColor,
  className,
  style,
  title,
  "aria-label": ariaLabel,
}: PaidIconProps) {
  const meta = getProvider(provider);
  const resolvedMode = colorMode === "tint" ? "monochrome" : (colorMode ?? meta.defaultColorMode ?? "monochrome");
  const src = getIconSrc(provider, resolvedMode);
  const label = ariaLabel ?? title ?? meta.name;
  const resolvedColor = color === "currentColor" ? FALLBACK_COLOR : color;

  if (!src) {
    return (
      <span
        role="img"
        aria-label={label}
        className={className}
        title={title ?? meta.name}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: size,
          height: size,
          borderRadius: 4,
          backgroundColor: backgroundColor ?? "#e8e8e8",
          color: resolvedColor,
          fontSize: Math.max(10, size * 0.28),
          fontWeight: 600,
          fontFamily: "system-ui, sans-serif",
          ...style,
        }}
      >
        {(meta.shortName ?? meta.name).slice(0, 3).toUpperCase()}
      </span>
    );
  }

  const { containerStyle, imageStyle } = buildIconStyles({
    src,
    size,
    color: resolvedColor,
    colorMode: resolvedMode,
  });

  const logo =
    resolvedMode === "monochrome" ? (
      <span aria-hidden style={containerStyle} />
    ) : (
      <span aria-hidden style={containerStyle}>
        <img src={src} alt="" style={imageStyle} draggable={false} />
      </span>
    );

  const mergedWrapper: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: size,
    height: size,
    flexShrink: 0,
    lineHeight: 0,
    backgroundColor: backgroundColor ?? "transparent",
    borderRadius: backgroundColor ? 6 : undefined,
    ...style,
  };

  return (
    <span
      role="img"
      aria-label={label}
      className={className}
      title={title ?? meta.name}
      style={mergedWrapper}
    >
      {logo}
    </span>
  );
}

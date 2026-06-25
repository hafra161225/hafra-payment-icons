import type { CSSProperties } from "react";
import type { ColorMode } from "../types";

export function buildIconStyles(options: {
  src: string;
  size: number;
  color: string;
  colorMode: ColorMode;
}): { containerStyle: CSSProperties; imageStyle: CSSProperties } {
  const { src, size, color, colorMode } = options;

  const baseContainer: CSSProperties = {
    display: "inline-block",
    width: size,
    height: size,
    flexShrink: 0,
    lineHeight: 0,
  };

  if (colorMode === "original") {
    return {
      containerStyle: baseContainer,
      imageStyle: {
        width: size,
        height: size,
        objectFit: "contain",
        display: "block",
      },
    };
  }

  return {
    containerStyle: {
      ...baseContainer,
      backgroundColor: color,
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    },
    imageStyle: {
      width: size,
      height: size,
      opacity: 0,
      display: "block",
    },
  };
}

import type { CSSProperties } from "react";

export type ProviderCategory = "bank" | "momo";

export type ColorMode = "original" | "monochrome" | "tint";

export type TextPosition = "right" | "bottom";

export interface ProviderMeta {
  id: ProviderId;
  name: string;
  shortName?: string;
  category: ProviderCategory;
  /** Use `original` when the logo has multiple brand colors (e.g. NBS blue + red). */
  defaultColorMode?: ColorMode;
}

export type ProviderId =
  | "cdh"
  | "centenary"
  | "ecobank"
  | "fdh"
  | "first-capital"
  | "national-bank"
  | "nbs"
  | "standard-bank"
  | "mbc"
  | "airtel-money"
  | "mpamba";

export interface PaidIconProps {
  /** Provider slug (e.g. `national-bank`, `airtel-money`) */
  provider: ProviderId;
  /** Width and height in pixels */
  size?: number;
  /** Logo mark color. Accepts any CSS color. */
  color?: string;
  /**
   * How color is applied to the extracted logo mark:
   * - `monochrome` — logo filled with `color` (default)
   * - `original` — raw source PNG as uploaded
   * - `tint` — alias of monochrome
   */
  colorMode?: ColorMode;
  /** Optional square background behind the logo (e.g. brand green) */
  backgroundColor?: string;
  className?: string;
  style?: CSSProperties;
  title?: string;
  "aria-label"?: string;
}

export interface PaidIconWithTextProps extends PaidIconProps {
  /** Text color (defaults to `color`, then `currentColor`) */
  textColor?: string;
  /** Label position relative to the icon */
  textPosition?: TextPosition;
  /** Gap between icon and label in pixels */
  gap?: number;
  /** Use short name when available */
  shortLabel?: boolean;
  /** Override the default provider name */
  label?: string;
  /** Font size for the label in pixels */
  fontSize?: number;
  className?: string;
}

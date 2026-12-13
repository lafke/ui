import type { SVGAttributes } from "react";
import { cn } from "../../utils/cn";
import { badgeShapes, type BadgeKind, type BadgeLayout } from "./badge-data";

export type { BadgeKind };

/**
 * The styles of the brand kit. `default` is a blue badge, `dark` a navy one, and `outline` a white
 * one with a blue border. The others have no background: `inline` is text beside the logo,
 * `stacked` puts the text above the logo, and `stacked-tight` is stacked with no space on the
 * left and right.
 */
export type BrandBadgeVariant =
  "default" | "dark" | "outline" | "inline" | "stacked" | "stacked-tight";

export interface BrandBadgeProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  "width" | "height" | "fill" | "children"
> {
  /** "Powered by Lafke" or "Scanned by Lafke". */
  kind: BadgeKind;
  variant?: BrandBadgeVariant;
  /**
   * For `inline`, `stacked` and `stacked-tight`, which have no background: light text and a white
   * logo, for dark backgrounds. The other variants carry their own background.
   */
  onDark?: boolean;
  /** Width in px or any CSS length. The height follows the aspect ratio. Defaults to 160 (68 for `stacked-tight`). */
  width?: number | string;
  /** The accessible name. Defaults to the text of the badge. */
  label?: string;
}

const palettes = {
  default: {
    background: "fill-lafke-brand-600 stroke-none",
    text: "fill-white",
    mark: "fill-white",
  },
  navy: { background: "fill-lafke-badge-navy stroke-none", text: "fill-white", mark: "fill-white" },
  outline: {
    background: "fill-white stroke-lafke-brand-600",
    text: "fill-lafke-brand-600",
    mark: "fill-lafke-brand-600",
  },
  flat: { background: "", text: "fill-lafke-badge-flat", mark: "fill-lafke-brand-600" },
  "flat-dark": { background: "", text: "fill-lafke-badge-flat-dark", mark: "fill-white" },
} as const;
const layouts: Record<BrandBadgeVariant, BadgeLayout> = {
  default: "wide",
  dark: "wide",
  outline: "wide",
  inline: "wide",
  stacked: "stacked",
  "stacked-tight": "tight",
};

const names: Record<BadgeKind, string> = {
  "powered-by": "Powered by Lafke",
  "scanned-by": "Scanned by Lafke",
};

/**
 * The "Powered by Lafke" and "Scanned by Lafke" badges. The artwork is the supplied SVG, and the
 * styles only differ in their colors, so no style needs its own file. Use the badges as they
 * are: do not rotate, crop or recolor them, and keep to these styles.
 */
export function BrandBadge({
  kind,
  variant = "default",
  onDark = false,
  width,
  label = names[kind],
  className,
  style,
  ...props
}: BrandBadgeProps) {
  const layout = layouts[variant];
  const shape = badgeShapes[kind][layout];
  const flat = variant === "inline" || variant === "stacked" || variant === "stacked-tight";
  const palette = flat ? (onDark ? "flat-dark" : "flat") : variant === "dark" ? "navy" : variant;
  const colors = palettes[palette];
  const background = cn("lafke-brand-badge__background stroke-[1.5]", colors.background);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={shape.viewBox}
      width={width ?? (layout === "tight" ? 68 : 160)}
      style={{
        display: "block",
        height: "auto",
        aspectRatio: `${shape.width} / ${shape.height}`,
        ...style,
      }}
      fill="none"
      role="img"
      aria-label={label}
      className={cn("lafke-brand-badge", className)}
      data-variant={variant}
      data-palette={palette}
      {...props}
    >
      {palette === "outline" ? (
        <rect
          className={background}
          x={0.75}
          y={0.75}
          width={shape.width - 1.5}
          height={shape.height - 1.5}
          rx={7.25}
        />
      ) : flat ? null : (
        <rect className={background} width={shape.width} height={shape.height} rx={8} />
      )}
      <path className={cn("lafke-brand-badge__text", colors.text)} d={shape.message} />
      {shape.mark.map((d, index) => (
        <path key={index} className={cn("lafke-brand-badge__mark", colors.mark)} d={d} />
      ))}
    </svg>
  );
}

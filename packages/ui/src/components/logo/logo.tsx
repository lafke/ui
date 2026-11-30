import type { SVGAttributes } from "react";
import { logoShapes } from "./logo-data";

export type LogoVariant = "visual-center" | "original";
export type LogoTone = "blue" | "white" | "black";

/** Fill of each tone, as in the supplied brand files. */
const fills: Record<LogoTone, string> = {
  blue: "#0057F5",
  white: "#FFFFFF",
  black: "#000000",
};

export interface LogoProps extends Omit<SVGAttributes<SVGSVGElement>, "width" | "height" | "fill"> {
  /**
   * `visual-center` is the Logo / Visual Center version from the guidelines: its artwork is
   * balanced inside its bounds, so it looks centered when the box is centered. Use it by
   * default. `original` is the wordmark with no adjustment.
   */
  variant?: LogoVariant;
  /**
   * `blue` for white or light backgrounds, `white` for dark or brand blue backgrounds. `black`
   * is not in the approved set of the guidelines.
   */
  tone?: LogoTone;
  /** Width in px or any CSS length. The height follows the aspect ratio. The minimum for digital use is 120. */
  width?: number | string;
  /** The accessible name. Pass `null` when the logo is decorative, for example next to the name. */
  label?: string | null;
}

/** The lafke wordmark. The artwork is the supplied SVG, scaled proportionally. */
export function Logo({
  variant = "visual-center",
  tone = "blue",
  width = 160,
  label = "Lafke",
  style,
  ...props
}: LogoProps) {
  const shape = variant === "original" ? logoShapes.original : logoShapes.visualCenter;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={shape.viewBox}
      width={width}
      style={{
        display: "block",
        height: "auto",
        aspectRatio: `${shape.width} / ${shape.height}`,
        ...style,
      }}
      fill="none"
      role={label === null ? undefined : "img"}
      aria-label={label ?? undefined}
      aria-hidden={label === null ? true : undefined}
      data-variant={variant}
      data-tone={tone}
      {...props}
    >
      {shape.paths.map((d, index) => (
        <path key={index} d={d} fill={fills[tone]} />
      ))}
    </svg>
  );
}

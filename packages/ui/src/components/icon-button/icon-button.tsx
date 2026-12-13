import { buttonBase } from "../../utils/slots";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "primary" | "secondary";
  size?: "small" | "medium";
  /** The accessible name. An icon alone has none. */
  "aria-label": string;
}

const tones = {
  primary: "bg-lafke-primary text-lafke-on-primary enabled:hover:bg-lafke-primary-hover",
  secondary:
    "bg-lafke-surface border-lafke-line text-lafke-primary enabled:hover:bg-lafke-brand-50",
} satisfies Record<NonNullable<IconButtonProps["tone"]>, string>;
const sizes = { small: "size-8", medium: "size-11" } satisfies Record<
  NonNullable<IconButtonProps["size"]>,
  string
>;
export function IconButton({
  tone = "primary",
  size = "medium",
  type = "button",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "lafke-icon-button",
        buttonBase,
        "p-0 transition-[background-color]",
        tones[tone],
        sizes[size],
        className,
      )}
      data-tone={tone}
      data-size={size}
      {...props}
    />
  );
}

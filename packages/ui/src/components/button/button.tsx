import { buttonBase } from "../../utils/slots";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export type ButtonTone = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Marks the button busy and ignores clicks. Change the label to describe the work. */
  loading?: boolean;
}

const tones = {
  primary: "bg-lafke-primary text-lafke-on-primary not-disabled:hover:bg-lafke-primary-hover",
  secondary:
    "bg-lafke-surface border-lafke-line text-lafke-default not-disabled:hover:bg-lafke-brand-50",
  ghost: "bg-transparent text-lafke-primary not-disabled:hover:bg-lafke-brand-50",
  danger: "bg-lafke-danger text-lafke-on-primary not-disabled:hover:bg-lafke-danger-hover",
} satisfies Record<ButtonTone, string>;
const sizes = {
  small: "h-8 px-3 text-xs/5",
  medium: "h-11 px-4 text-sm",
  large: "h-13 px-6 text-sm",
} satisfies Record<ButtonSize, string>;
export function buttonVariants({
  tone = "primary",
  size = "medium",
  className,
}: Pick<ButtonProps, "tone" | "size" | "className"> = {}) {
  return cn(
    "lafke-button",
    buttonBase,
    "min-w-0 py-0 font-lafke-sans font-medium whitespace-nowrap no-underline transition-[background-color,border-color,color] enabled:data-[loading]:cursor-progress",
    tones[tone],
    sizes[size],
    className,
  );
}
export function Button({
  tone = "primary",
  size = "medium",
  loading = false,
  type = "button",
  className,
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ tone, size, className })}
      data-tone={tone}
      data-size={size}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled}
      onClick={loading ? undefined : onClick}
      {...props}
    />
  );
}

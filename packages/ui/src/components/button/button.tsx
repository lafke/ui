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
  primary:
    "bg-lafke-primary text-lafke-on-primary not-disabled:hover:bg-lafke-primary-hover enabled:active:bg-lafke-primary-active",
  secondary:
    "bg-lafke-surface border-lafke-line-strong text-lafke-default not-disabled:hover:bg-lafke-surface-hover enabled:active:bg-lafke-surface-active",
  ghost:
    "bg-transparent text-lafke-default not-disabled:hover:bg-lafke-surface-hover enabled:active:bg-lafke-surface-active",
  danger: "bg-lafke-danger text-lafke-on-primary not-disabled:hover:bg-lafke-danger-hover",
} satisfies Record<ButtonTone, string>;
const sizes = {
  small: "h-(--lafke-control-sm) px-2.5 text-xs",
  medium: "h-(--lafke-control-md) px-3.5 text-sm",
  large: "h-(--lafke-control-lg) px-5 text-sm",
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
      // Cancelled, not only ignored: a busy submit button must not send its form again.
      onClick={loading ? (event) => event.preventDefault() : onClick}
      {...props}
    />
  );
}

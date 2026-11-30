import type { ButtonHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./button.css";

export type ButtonTone = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Marks the button busy and ignores clicks. Change the label to describe the work. */
  loading?: boolean;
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
      className={cx("lafke-button", className)}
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

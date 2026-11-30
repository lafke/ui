import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./spinner.css";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "small" | "medium" | "large";
  label?: string;
}

export function Spinner({ size = "medium", label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cx("lafke-spinner", className)}
      data-size={size}
      {...props}
    />
  );
}

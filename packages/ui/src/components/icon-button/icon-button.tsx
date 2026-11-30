import type { ButtonHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./icon-button.css";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "primary" | "secondary";
  size?: "small" | "medium";
  /** The accessible name. An icon alone has none. */
  "aria-label": string;
}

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
      className={cx("lafke-icon-button", className)}
      data-tone={tone}
      data-size={size}
      {...props}
    />
  );
}

import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./badge.css";

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "error";
export type BadgeVariant = "subtle" | "solid";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  variant?: BadgeVariant;
}

export function Badge({ tone = "neutral", variant = "subtle", className, ...props }: BadgeProps) {
  return (
    <span
      className={cx("lafke-badge", className)}
      data-tone={tone}
      data-variant={variant}
      {...props}
    />
  );
}

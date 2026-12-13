import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "error";
export type BadgeVariant = "subtle" | "solid";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  variant?: BadgeVariant;
}

const tones = {
  neutral: {
    subtle: "bg-lafke-surface-muted text-lafke-brand-900",
    solid: "bg-lafke-brand-900 text-lafke-on-primary",
  },
  info: {
    subtle: "bg-lafke-info-subtle text-lafke-info",
    solid: "bg-lafke-info text-lafke-on-primary",
  },
  success: {
    subtle: "bg-lafke-success-subtle text-lafke-success",
    solid: "bg-lafke-success text-lafke-on-primary",
  },
  warning: {
    subtle: "bg-lafke-warning-subtle text-lafke-warning",
    solid: "bg-lafke-warning text-lafke-on-primary",
  },
  error: {
    subtle: "bg-lafke-danger-subtle text-lafke-danger",
    solid: "bg-lafke-danger text-lafke-on-primary",
  },
} satisfies Record<BadgeTone, Record<BadgeVariant, string>>;
export function Badge({ tone = "neutral", variant = "subtle", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "lafke-badge inline-flex items-center justify-center text-center box-border h-6.5 py-0 px-3 rounded-sm font-lafke-sans font-medium text-xs whitespace-nowrap",
        tones[tone][variant],
        className,
      )}
      data-tone={tone}
      data-variant={variant}
      {...props}
    />
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "small" | "medium" | "large";
  label?: string;
}

const sizes = {
  small: "size-4",
  medium: "size-6",
  large: "size-10 border-4",
} satisfies Record<NonNullable<SpinnerProps["size"]>, string>;
export function Spinner({ size = "medium", label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        "lafke-spinner inline-block box-border border-2 border-solid border-lafke-line border-t-lafke-primary rounded-full animate-spin motion-reduce:[animation-duration:2s]",
        sizes[size],
        className,
      )}
      data-size={size}
      {...props}
    />
  );
}

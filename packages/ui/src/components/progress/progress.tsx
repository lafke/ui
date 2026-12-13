import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface ProgressProps extends Omit<
  ComponentProps<typeof BaseProgress.Root>,
  "children" | "className" | "value"
> {
  /** 0 to 100. `null` shows the indeterminate state. */
  value: number | null;
  label?: ReactNode;
  /** Text at the end of the header. Defaults to the percentage. */
  status?: ReactNode;
  showValue?: boolean;
  error?: boolean;
  /**
   * The bar thickness: `small` is 4px (the default), `medium` 6px, and `large` 8px, for a main
   * task.
   */
  size?: "small" | "medium" | "large";
  className?: string;
}

const sizes = {
  small: { height: "h-1", radius: "rounded-xs" },
  medium: { height: "h-1.5", radius: "rounded-sm" },
  large: { height: "h-2", radius: "rounded-sm" },
} satisfies Record<NonNullable<ProgressProps["size"]>, { height: string; radius: string }>;
export function Progress({
  value,
  label,
  status,
  showValue,
  error,
  size = "small",
  className,
  ...props
}: ProgressProps) {
  const trailing = status ?? (showValue && value !== null ? `${Math.round(value)}%` : null);
  return (
    <BaseProgress.Root
      value={value}
      className={cn("lafke-progress block w-full font-lafke-sans", className)}
      data-invalid={error ? "" : undefined}
      data-size={size}
      {...props}
    >
      {label || trailing ? (
        <div className="lafke-progress__header flex items-baseline justify-between mb-3">
          {label ? (
            <BaseProgress.Label className="lafke-progress__label text-lafke-default text-sm">
              {label}
            </BaseProgress.Label>
          ) : (
            <span />
          )}
          {trailing ? (
            <span
              className={cn(
                "lafke-progress__status text-xs",
                error ? "text-lafke-danger" : "text-lafke-muted",
              )}
            >
              {trailing}
            </span>
          ) : null}
        </div>
      ) : null}
      <BaseProgress.Track
        className={cn(
          "lafke-progress__track relative overflow-hidden bg-lafke-surface-muted",
          sizes[size].height,
          sizes[size].radius,
        )}
      >
        <BaseProgress.Indicator
          className={cn(
            "lafke-progress__indicator h-full transition-[width] duration-200 ease-in-out motion-reduce:transition-none",
            value === null &&
              "absolute w-[30%] motion-safe:animate-lafke-progress motion-reduce:left-[35%]",
            sizes[size].radius,
            error ? "bg-lafke-danger" : "bg-lafke-primary",
          )}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}

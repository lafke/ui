import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./progress.css";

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
   * The bar thickness: `small` is 4px (the default), `medium` 6px, and `large` 8px on a pale track,
   * for a main task.
   */
  size?: "small" | "medium" | "large";
  className?: string;
}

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
      className={cx("lafke-progress", className)}
      data-invalid={error ? "" : undefined}
      data-size={size}
      {...props}
    >
      {label || trailing ? (
        <div className="lafke-progress__header">
          {label ? (
            <BaseProgress.Label className="lafke-progress__label">{label}</BaseProgress.Label>
          ) : (
            <span />
          )}
          {trailing ? <span className="lafke-progress__status">{trailing}</span> : null}
        </div>
      ) : null}
      <BaseProgress.Track className="lafke-progress__track">
        <BaseProgress.Indicator className="lafke-progress__indicator" />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}

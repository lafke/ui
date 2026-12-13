import type { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface FormLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  /** Shows "Optional" under the label. */
  optional?: boolean;
  disabled?: boolean;
  /** A line under the label. */
  description?: ReactNode;
  /** Replaces the description in the danger color. */
  error?: ReactNode;
}

export function FormLabel({
  required,
  optional,
  disabled,
  description,
  error,
  className,
  children,
  ...props
}: FormLabelProps) {
  const hint = error ?? description ?? (optional ? "Optional" : null);
  return (
    <div
      className={cn("lafke-form-label font-lafke-sans group/label", className)}
      data-disabled={disabled ? "" : undefined}
      data-invalid={error ? "" : undefined}
    >
      <label
        className="lafke-form-label__text block text-lafke-default text-sm font-medium group-data-disabled/label:text-lafke-disabled"
        {...props}
      >
        {children}
        {required ? (
          <span className="lafke-form-label__required" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <p className="lafke-form-label__hint m-0 mt-2 text-lafke-muted text-xs group-data-invalid/label:text-lafke-danger group-data-disabled/label:text-lafke-disabled">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

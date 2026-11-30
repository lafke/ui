import type { LabelHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./form-label.css";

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
      className={cx("lafke-form-label", className)}
      data-disabled={disabled ? "" : undefined}
      data-invalid={error ? "" : undefined}
    >
      <label className="lafke-form-label__text" {...props}>
        {children}
        {required ? (
          <span className="lafke-form-label__required" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {hint ? <p className="lafke-form-label__hint">{hint}</p> : null}
    </div>
  );
}

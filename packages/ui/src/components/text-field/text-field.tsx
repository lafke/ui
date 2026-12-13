import { focusInput } from "../../utils/focus-input";
import { controlClasses, controlInputClasses, controlInputFillClasses } from "../../utils/slots";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Field } from "../field";

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: ReactNode;
  /** Helper text under the field. Replaced by `error` while the field is invalid. */
  description?: ReactNode;
  error?: ReactNode;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
}

export function TextField({
  label,
  description,
  error,
  startAdornment,
  endAdornment,
  id,
  className,
  required,
  disabled,
  "aria-describedby": extraDescription,
  ...props
}: TextFieldProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      required={required}
      disabled={disabled}
      id={id}
      className={className}
    >
      {({ id: inputId, describedBy, invalid }) => (
        <div className={controlClasses} onClick={focusInput}>
          {startAdornment}
          <input
            id={inputId}
            className={cn(controlInputClasses, controlInputFillClasses)}
            aria-invalid={invalid || undefined}
            // Keep the field's own message when the caller describes it further.
            aria-describedby={cn(describedBy, extraDescription) || undefined}
            required={required}
            disabled={disabled}
            {...props}
          />
          {endAdornment}
        </div>
      )}
    </Field>
  );
}

import { controlClasses, controlInputClasses } from "../../utils/slots";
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
        <div className={controlClasses}>
          {startAdornment}
          <input
            id={inputId}
            className={cn(controlInputClasses)}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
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

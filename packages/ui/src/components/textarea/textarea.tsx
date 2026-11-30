import type { ReactNode, TextareaHTMLAttributes } from "react";
import { Field } from "../field";
import "./textarea.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
}

export function Textarea({
  label,
  description,
  error,
  id,
  className,
  required,
  disabled,
  ...props
}: TextareaProps) {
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
      {({ id: textareaId, describedBy, invalid }) => (
        <textarea
          id={textareaId}
          className="lafke-control lafke-textarea"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          required={required}
          disabled={disabled}
          rows={4}
          {...props}
        />
      )}
    </Field>
  );
}

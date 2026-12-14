import { cn } from "../../utils/cn";
import { controlClasses } from "../../utils/slots";
import type { ReactNode, TextareaHTMLAttributes } from "react";
import { Field } from "../field";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  /** Whether the reader can drag it taller. */
  resizable?: boolean;
}

export function Textarea({
  label,
  description,
  error,
  id,
  className,
  required,
  disabled,
  resizable = true,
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
          className={cn(
            controlClasses,
            "lafke-textarea block min-h-[96px] p-3 resize-y font-lafke-sans font-normal text-sm placeholder:text-lafke-muted",
            !resizable && "resize-none",
          )}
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

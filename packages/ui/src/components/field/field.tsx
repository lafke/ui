import { useId, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { FormLabel } from "../form-label";

export interface FieldRenderProps {
  /** Id for the control, so the label points at it. */
  id: string;
  labelId: string;
  /** Id of the description or error line, for aria-describedby. */
  describedBy: string | undefined;
  invalid: boolean;
}

export interface FieldProps {
  label: ReactNode;
  /** Helper text under the control. Replaced by `error` while the field is invalid. */
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
  children: ReactNode | ((props: FieldRenderProps) => ReactNode);
}

/** Label, control and helper or error text, shared by every form control. */
export function Field({
  label,
  description,
  error,
  required,
  disabled,
  id,
  className,
  children,
}: FieldProps) {
  const generated = useId();
  const controlId = id ?? generated;
  const labelId = `${controlId}-label`;
  const messageId = `${controlId}-message`;
  const message = error ?? description;
  const invalid = Boolean(error);
  return (
    <div
      className={cn("lafke-field flex flex-col gap-2 font-lafke-sans group/field", className)}
      data-invalid={invalid ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      <FormLabel id={labelId} htmlFor={controlId} required={required} disabled={disabled}>
        {label}
      </FormLabel>
      {typeof children === "function"
        ? children({
            id: controlId,
            labelId,
            describedBy: message ? messageId : undefined,
            invalid,
          })
        : children}
      {message ? (
        <p
          id={messageId}
          className="lafke-field__message m-0 text-lafke-muted text-xs group-data-invalid/field:text-lafke-danger group-data-disabled/field:text-lafke-disabled"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}

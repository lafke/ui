import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Field } from "../field";
import "./number-input.css";

export interface NumberInputProps extends Omit<
  ComponentProps<typeof BaseNumberField.Root>,
  "children" | "className" | "id"
> {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  id?: string;
  className?: string;
}

export function NumberInput({
  label,
  description,
  error,
  id,
  className,
  required,
  disabled,
  ...props
}: NumberInputProps) {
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
        <BaseNumberField.Root required={required} disabled={disabled} {...props}>
          <BaseNumberField.Group className="lafke-control lafke-number">
            <BaseNumberField.Input
              id={inputId}
              className="lafke-control__input"
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
            />
            <div className="lafke-number__steppers">
              <BaseNumberField.Increment className="lafke-number__button" aria-label="Increase">
                <Plus size={12} aria-hidden="true" />
              </BaseNumberField.Increment>
              <BaseNumberField.Decrement className="lafke-number__button" aria-label="Decrease">
                <Minus size={12} aria-hidden="true" />
              </BaseNumberField.Decrement>
            </div>
          </BaseNumberField.Group>
        </BaseNumberField.Root>
      )}
    </Field>
  );
}

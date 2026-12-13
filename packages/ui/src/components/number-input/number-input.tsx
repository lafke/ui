import { cn } from "../../utils/cn";
import { useResetKey } from "../../utils/form";
import { controlClasses, controlInputClasses, controlInputFillClasses } from "../../utils/slots";
import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Field } from "../field";

const numberButtonClasses =
  "lafke-number__button inline-flex flex-none items-center justify-center size-[calc(var(--lafke-control-md)-2px)] p-0 border-0 border-l border-solid border-l-lafke-line-strong group-data-disabled/field:border-l-lafke-line bg-transparent text-lafke-muted cursor-pointer enabled:hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2 disabled:text-lafke-disabled disabled:cursor-not-allowed";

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
  const [group, resetKey] = useResetKey<HTMLDivElement>();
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
        <BaseNumberField.Root key={resetKey} required={required} disabled={disabled} {...props}>
          <BaseNumberField.Group
            ref={group}
            className={cn(controlClasses, "lafke-number overflow-hidden pr-0")}
          >
            <BaseNumberField.Input
              id={inputId}
              className={cn(controlInputClasses, controlInputFillClasses)}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
            />
            <div className="lafke-number__steppers flex flex-none self-stretch">
              <BaseNumberField.Decrement className={numberButtonClasses} aria-label="Decrease">
                <Minus size={12} aria-hidden="true" />
              </BaseNumberField.Decrement>
              <BaseNumberField.Increment className={numberButtonClasses} aria-label="Increase">
                <Plus size={12} aria-hidden="true" />
              </BaseNumberField.Increment>
            </div>
          </BaseNumberField.Group>
        </BaseNumberField.Root>
      )}
    </Field>
  );
}

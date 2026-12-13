import { cn } from "../../utils/cn";
import {
  controlClasses,
  controlIconClasses,
  popupPositionerClasses,
  selectPopupClasses,
  selectItemClasses,
  selectCheckClasses,
} from "../../utils/slots";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { useResetKey } from "../../utils/form";
import { Field } from "../field";

export interface Option {
  value: string;
  label: string;
}

export interface SelectProps {
  label: ReactNode;
  options: Option[];
  placeholder?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  /** Submits the chosen value with a form under this name. */
  name?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function Select({
  label,
  options,
  placeholder = "Choose an option",
  description,
  error,
  required,
  disabled,
  id,
  className,
  onValueChange,
  ...state
}: SelectProps) {
  const [control, resetKey] = useResetKey<HTMLButtonElement>();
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
      {({ id: triggerId, labelId, describedBy, invalid }) => (
        <BaseSelect.Root
          key={resetKey}
          items={options}
          required={required}
          disabled={disabled}
          onValueChange={(next) => onValueChange?.(next as string | null)}
          {...state}
        >
          <BaseSelect.Trigger
            ref={control}
            id={triggerId}
            className={cn(controlClasses, "lafke-select__trigger justify-between cursor-pointer")}
            aria-labelledby={labelId}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
          >
            <BaseSelect.Value
              className="lafke-select__value data-[placeholder]:text-lafke-muted"
              placeholder={placeholder}
            />
            <BaseSelect.Icon className={controlIconClasses}>
              <ChevronDown size={16} aria-hidden="true" />
            </BaseSelect.Icon>
          </BaseSelect.Trigger>
          <BaseSelect.Portal>
            <BaseSelect.Positioner sideOffset={4} className={popupPositionerClasses}>
              <BaseSelect.Popup className={selectPopupClasses}>
                <BaseSelect.List>
                  {options.map((option) => (
                    <BaseSelect.Item
                      key={option.value}
                      value={option.value}
                      className={selectItemClasses}
                    >
                      <BaseSelect.ItemIndicator className={selectCheckClasses}>
                        <Check size={14} aria-hidden="true" />
                      </BaseSelect.ItemIndicator>
                      <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                    </BaseSelect.Item>
                  ))}
                </BaseSelect.List>
              </BaseSelect.Popup>
            </BaseSelect.Positioner>
          </BaseSelect.Portal>
        </BaseSelect.Root>
      )}
    </Field>
  );
}

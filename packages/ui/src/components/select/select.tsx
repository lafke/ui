import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Field } from "../field";
import "./select.css";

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
          items={options}
          required={required}
          disabled={disabled}
          onValueChange={(next) => onValueChange?.(next as string | null)}
          {...state}
        >
          <BaseSelect.Trigger
            id={triggerId}
            className="lafke-control lafke-select__trigger"
            aria-labelledby={labelId}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
          >
            <BaseSelect.Value className="lafke-select__value" placeholder={placeholder} />
            <BaseSelect.Icon className="lafke-control__icon">
              <ChevronDown size={16} aria-hidden="true" />
            </BaseSelect.Icon>
          </BaseSelect.Trigger>
          <BaseSelect.Portal>
            <BaseSelect.Positioner sideOffset={4} className="lafke-popup-positioner">
              <BaseSelect.Popup className="lafke-select__popup">
                <BaseSelect.List>
                  {options.map((option) => (
                    <BaseSelect.Item
                      key={option.value}
                      value={option.value}
                      className="lafke-select__item"
                    >
                      <BaseSelect.ItemIndicator className="lafke-select__check">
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

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Field } from "../field";
import type { Option } from "../select";
import "../select/select.css";
import "./combobox.css";

export interface ComboboxProps {
  label: ReactNode;
  options: Option[];
  placeholder?: string;
  value?: Option | null;
  defaultValue?: Option | null;
  onValueChange?: (value: Option | null) => void;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function Combobox({
  label,
  options,
  placeholder = "Search…",
  description,
  error,
  required,
  disabled,
  id,
  className,
  onValueChange,
  ...state
}: ComboboxProps) {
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
        <BaseCombobox.Root
          items={options}
          itemToStringLabel={(item: Option) => item.label}
          disabled={disabled}
          required={required}
          onValueChange={(next) => onValueChange?.((next as Option | null) ?? null)}
          {...state}
        >
          <div className="lafke-control lafke-combobox">
            <BaseCombobox.Input
              id={inputId}
              className="lafke-control__input"
              placeholder={placeholder}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
            />
            <BaseCombobox.Trigger className="lafke-combobox__trigger" aria-label="Show options">
              <ChevronDown size={16} aria-hidden="true" />
            </BaseCombobox.Trigger>
          </div>
          <BaseCombobox.Portal>
            <BaseCombobox.Positioner sideOffset={4} className="lafke-popup-positioner">
              <BaseCombobox.Popup className="lafke-select__popup">
                <BaseCombobox.Empty className="lafke-combobox__empty">
                  No results found.
                </BaseCombobox.Empty>
                <BaseCombobox.List>
                  {(item: Option) => (
                    <BaseCombobox.Item key={item.value} value={item} className="lafke-select__item">
                      <BaseCombobox.ItemIndicator className="lafke-select__check">
                        <Check size={14} aria-hidden="true" />
                      </BaseCombobox.ItemIndicator>
                      {item.label}
                    </BaseCombobox.Item>
                  )}
                </BaseCombobox.List>
              </BaseCombobox.Popup>
            </BaseCombobox.Positioner>
          </BaseCombobox.Portal>
        </BaseCombobox.Root>
      )}
    </Field>
  );
}

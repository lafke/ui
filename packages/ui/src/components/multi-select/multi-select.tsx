import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";
import type { ReactNode } from "react";
import { Field } from "../field";
import type { Option } from "../select";
import "../select/select.css";
import "./multi-select.css";

export interface MultiSelectProps {
  label: ReactNode;
  options: Option[];
  placeholder?: string;
  value?: Option[];
  defaultValue?: Option[];
  onValueChange?: (value: Option[]) => void;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function MultiSelect({
  label,
  options,
  placeholder = "Add…",
  description,
  error,
  required,
  disabled,
  id,
  className,
  onValueChange,
  ...state
}: MultiSelectProps) {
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
          multiple
          items={options}
          itemToStringLabel={(item: Option) => item.label}
          disabled={disabled}
          onValueChange={(next) => onValueChange?.(next as Option[])}
          {...state}
        >
          <BaseCombobox.Chips className="lafke-control lafke-multi">
            <BaseCombobox.Value>
              {(selected: Option[]) => (
                <>
                  {selected.map((item) => (
                    <BaseCombobox.Chip key={item.value} className="lafke-multi__chip">
                      {item.label}
                      <BaseCombobox.ChipRemove
                        className="lafke-multi__remove"
                        aria-label={`Remove ${item.label}`}
                      >
                        <X size={12} aria-hidden="true" />
                      </BaseCombobox.ChipRemove>
                    </BaseCombobox.Chip>
                  ))}
                  <BaseCombobox.Input
                    id={inputId}
                    className="lafke-control__input lafke-multi__input"
                    placeholder={selected.length ? "" : placeholder}
                    aria-invalid={invalid || undefined}
                    aria-describedby={describedBy}
                  />
                </>
              )}
            </BaseCombobox.Value>
            <BaseCombobox.Trigger className="lafke-combobox__trigger" aria-label="Show options">
              <ChevronDown size={16} aria-hidden="true" />
            </BaseCombobox.Trigger>
          </BaseCombobox.Chips>
          <BaseCombobox.Portal>
            <BaseCombobox.Positioner sideOffset={4} className="lafke-popup-positioner">
              <BaseCombobox.Popup className="lafke-select__popup">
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

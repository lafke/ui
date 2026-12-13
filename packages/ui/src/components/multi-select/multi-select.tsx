import { cn } from "../../utils/cn";
import {
  controlClasses,
  controlInputClasses,
  comboboxTriggerClasses,
  popupPositionerClasses,
  selectPopupClasses,
  selectItemClasses,
  selectCheckClasses,
} from "../../utils/slots";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";
import type { ReactNode } from "react";
import { Field } from "../field";
import type { Option } from "../select";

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
          <BaseCombobox.Chips
            className={cn(controlClasses, "lafke-multi flex-wrap gap-1.5 py-1 px-2")}
          >
            <BaseCombobox.Value>
              {(selected: Option[]) => (
                <>
                  {selected.map((item) => (
                    <BaseCombobox.Chip
                      key={item.value}
                      className="lafke-multi__chip inline-flex items-center gap-2 h-6 py-0 pr-2 pl-2.5 rounded-sm bg-lafke-surface-muted text-lafke-default text-xs"
                    >
                      {item.label}
                      <BaseCombobox.ChipRemove
                        className="lafke-multi__remove inline-flex p-0 border-0 bg-transparent text-inherit cursor-pointer"
                        aria-label={`Remove ${item.label}`}
                      >
                        <X size={12} aria-hidden="true" />
                      </BaseCombobox.ChipRemove>
                    </BaseCombobox.Chip>
                  ))}
                  <BaseCombobox.Input
                    id={inputId}
                    className={cn(controlInputClasses, "lafke-multi__input min-w-15 h-6")}
                    placeholder={selected.length ? "" : placeholder}
                    aria-invalid={invalid || undefined}
                    aria-describedby={describedBy}
                  />
                </>
              )}
            </BaseCombobox.Value>
            <BaseCombobox.Trigger className={comboboxTriggerClasses} aria-label="Show options">
              <ChevronDown size={16} aria-hidden="true" />
            </BaseCombobox.Trigger>
          </BaseCombobox.Chips>
          <BaseCombobox.Portal>
            <BaseCombobox.Positioner sideOffset={4} className={popupPositionerClasses}>
              <BaseCombobox.Popup className={selectPopupClasses}>
                <BaseCombobox.List>
                  {(item: Option) => (
                    <BaseCombobox.Item key={item.value} value={item} className={selectItemClasses}>
                      <BaseCombobox.ItemIndicator className={selectCheckClasses}>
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

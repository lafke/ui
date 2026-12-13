import { cn } from "../../utils/cn";
import {
  controlClasses,
  controlInputClasses,
  controlInputFillClasses,
  comboboxTriggerClasses,
  comboboxEmptyClasses,
  popupPositionerClasses,
  selectPopupClasses,
  selectItemClasses,
  selectCheckClasses,
} from "../../utils/slots";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { useResetKey } from "../../utils/form";
import { Field } from "../field";
import type { Option } from "../select";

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
  /** Submits the chosen value with a form under this name. */
  name?: string;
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
  const [control, resetKey] = useResetKey<HTMLInputElement>();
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
          key={resetKey}
          items={options}
          itemToStringLabel={(item: Option) => item.label}
          disabled={disabled}
          required={required}
          onValueChange={(next) => onValueChange?.((next as Option | null) ?? null)}
          {...state}
        >
          <div
            className={cn(
              controlClasses,
              "lafke-combobox pr-2 motion-safe:transition-[background-color] duration-150 ease-in-out",
              !disabled && "hover:bg-lafke-surface-hover",
            )}
          >
            <BaseCombobox.Input
              ref={control}
              id={inputId}
              // The trigger sits over the end of the input, so a fill on the input runs under it.
              className={cn(
                controlInputClasses,
                controlInputFillClasses,
                "not-last:-me-11 not-last:pe-11",
              )}
              placeholder={placeholder}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
            />
            <BaseCombobox.Trigger
              className={cn(comboboxTriggerClasses, "relative")}
              aria-label="Show options"
            >
              <ChevronDown size={16} aria-hidden="true" />
            </BaseCombobox.Trigger>
          </div>
          <BaseCombobox.Portal>
            <BaseCombobox.Positioner sideOffset={4} className={popupPositionerClasses}>
              <BaseCombobox.Popup className={selectPopupClasses}>
                <BaseCombobox.Empty className={comboboxEmptyClasses}>
                  No results found.
                </BaseCombobox.Empty>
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

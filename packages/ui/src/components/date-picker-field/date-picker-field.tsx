import { cn } from "../../utils/cn";
import {
  popupMotion,
  controlClasses,
  controlIconClasses,
  popupPositionerClasses,
} from "../../utils/slots";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { CalendarDays } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Calendar } from "../calendar";
import { Field } from "../field";

export interface DatePickerFieldProps {
  label: ReactNode;
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date | null) => void;
  placeholder?: string;
  locale?: string;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function DatePickerField({
  label,
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "Select a date",
  locale = "en-US",
  description,
  error,
  required,
  disabled,
  id,
  className,
}: DatePickerFieldProps) {
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const [open, setOpen] = useState(false);
  const current = value === undefined ? inner : value;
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
        <BasePopover.Root open={open} onOpenChange={setOpen}>
          <BasePopover.Trigger
            id={triggerId}
            className={cn(controlClasses, "lafke-date__trigger justify-between cursor-pointer")}
            disabled={disabled}
            aria-labelledby={labelId}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
          >
            <span
              className="lafke-date__text data-[placeholder]:text-lafke-muted"
              data-placeholder={current ? undefined : ""}
            >
              {current
                ? new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(current)
                : placeholder}
            </span>
            <CalendarDays size={16} className={controlIconClasses} aria-hidden="true" />
          </BasePopover.Trigger>
          <BasePopover.Portal>
            <BasePopover.Positioner sideOffset={4} align="start" className={popupPositionerClasses}>
              <BasePopover.Popup
                className={cn(
                  "lafke-date__popup max-w-(--available-width) max-h-(--available-height) overflow-auto shadow-(--lafke-shadow-lg) rounded-md outline-none",
                  popupMotion,
                )}
              >
                <Calendar
                  value={current}
                  locale={locale}
                  onValueChange={(next) => {
                    const date = next instanceof Date ? next : null;
                    setInner(date);
                    onValueChange?.(date);
                    if (date) setOpen(false);
                  }}
                />
              </BasePopover.Popup>
            </BasePopover.Positioner>
          </BasePopover.Portal>
        </BasePopover.Root>
      )}
    </Field>
  );
}

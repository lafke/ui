import { cn } from "../../utils/cn";
import { RequiredGuard, useFormReset } from "../../utils/form";
import {
  popupMotion,
  controlClasses,
  controlIconClasses,
  popupPositionerClasses,
} from "../../utils/slots";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { CalendarDays } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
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
  const popupRef = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useFormReset(trigger, () => {
    setInner(defaultValue);
    setOpen(false);
  });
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
        <BasePopover.Root open={open} onOpenChange={setOpen} modal="trap-focus">
          <BasePopover.Trigger
            ref={trigger}
            id={triggerId}
            className={cn(controlClasses, "lafke-date__trigger justify-between cursor-pointer")}
            disabled={disabled}
            // The value is part of the name, so it is announced with the label.
            aria-labelledby={`${labelId} ${triggerId}-value`}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
          >
            <span
              id={`${triggerId}-value`}
              className="lafke-date__text data-[placeholder]:text-lafke-muted"
              data-placeholder={current ? undefined : ""}
            >
              {current
                ? new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(current)
                : placeholder}
            </span>
            <CalendarDays size={16} className={controlIconClasses} aria-hidden="true" />
          </BasePopover.Trigger>
          {required && (
            <RequiredGuard
              empty={!current}
              disabled={disabled}
              onFocus={() => trigger.current?.focus()}
            />
          )}
          <BasePopover.Portal>
            <BasePopover.Positioner sideOffset={4} align="start" className={popupPositionerClasses}>
              <BasePopover.Popup
                ref={popupRef}
                aria-label="Choose date"
                aria-modal="true"
                // Start on the selected day, or today, instead of the first button.
                initialFocus={() =>
                  popupRef.current?.querySelector<HTMLElement>('[role="gridcell"][tabindex="0"]')
                }
                className={cn(
                  "lafke-date__popup relative max-w-(--available-width) max-h-(--available-height) overflow-auto shadow-(--lafke-shadow-lg) rounded-md outline-none",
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
                {/* Focus is only trapped with a close part. It shows once focus reaches it. */}
                <BasePopover.Close className="lafke-date__close absolute bottom-3.25 left-1/2 -translate-x-1/2 h-7 pointer-coarse:h-10 px-2 py-0 border-0 rounded-sm bg-lafke-surface text-lafke-primary font-lafke-sans text-xs cursor-pointer opacity-0 pointer-events-none focus:opacity-100 focus:pointer-events-auto focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1">
                  Close
                </BasePopover.Close>
              </BasePopover.Popup>
            </BasePopover.Positioner>
          </BasePopover.Portal>
        </BasePopover.Root>
      )}
    </Field>
  );
}

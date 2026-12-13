import { controlClasses, controlInputClasses, controlInputFillClasses } from "../../utils/slots";
import { useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Field } from "../field";

export interface ColorPickerFieldProps {
  label: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  description?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  id?: string;
  className?: string;
}

const hex = /^#[0-9a-f]{6}$/i;

export function ColorPickerField({
  label,
  value,
  defaultValue = "#0057f5",
  onValueChange,
  description,
  error,
  disabled,
  id,
  className,
}: ColorPickerFieldProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  function set(next: string) {
    setInner(next);
    onValueChange?.(next);
  }
  return (
    <Field
      label={label}
      description={description}
      error={error}
      disabled={disabled}
      id={id}
      className={className}
    >
      {({ id: inputId, describedBy, invalid }) => (
        <div className={controlClasses}>
          <input
            type="color"
            className="lafke-color__swatch flex-none size-6 p-0 border-0 bg-transparent cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-sm [&::-moz-color-swatch]:border-0 [&::-moz-color-swatch]:rounded-sm"
            aria-label="Pick a color"
            value={hex.test(current) ? current : "#000000"}
            disabled={disabled}
            onChange={(event) => set(event.target.value.toUpperCase())}
          />
          <input
            id={inputId}
            className={cn(controlInputClasses, controlInputFillClasses)}
            value={current.toUpperCase()}
            maxLength={7}
            spellCheck={false}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            onChange={(event) => {
              // Upper case it in place. Changing it on render would move the caret to the end.
              const input = event.target;
              const { selectionStart, selectionEnd } = input;
              input.value = input.value.toUpperCase();
              input.setSelectionRange(selectionStart, selectionEnd);
              set(input.value);
            }}
            // Accept a colour typed without "#" or in the short form.
            onBlur={() => {
              const digits = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(current.trim())?.[1];
              if (!digits || hex.test(current)) return;
              const full = digits.length === 3 ? digits.replace(/./g, "$&$&") : digits;
              set(`#${full.toUpperCase()}`);
            }}
          />
        </div>
      )}
    </Field>
  );
}

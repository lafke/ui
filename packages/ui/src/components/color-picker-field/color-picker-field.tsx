import { useState, type ReactNode } from "react";
import { Field } from "../field";
import "./color-picker-field.css";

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
        <div className="lafke-control">
          <input
            type="color"
            className="lafke-color__swatch"
            aria-label="Pick a color"
            value={hex.test(current) ? current : "#000000"}
            disabled={disabled}
            onChange={(event) => set(event.target.value.toUpperCase())}
          />
          <input
            id={inputId}
            className="lafke-control__input"
            value={current.toUpperCase()}
            maxLength={7}
            spellCheck={false}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            onChange={(event) => set(event.target.value)}
          />
        </div>
      )}
    </Field>
  );
}

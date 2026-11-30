import { Clock } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { TextField } from "../text-field";
import "./time-picker-field.css";

export interface TimePickerFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
}

/** The browser's own time input, so keyboard and locale handling come for free. */
export function TimePickerField(props: TimePickerFieldProps) {
  return (
    <TextField
      {...props}
      type="time"
      className={props.className}
      endAdornment={<Clock size={16} className="lafke-control__icon" aria-hidden="true" />}
    />
  );
}

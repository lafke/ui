import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { TextField, type TextFieldProps } from "../text-field";

export type PasswordFieldProps = Omit<TextFieldProps, "type" | "endAdornment">;

export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      autoComplete="current-password"
      {...props}
      type={visible ? "text" : "password"}
      endAdornment={
        <button
          type="button"
          className="lafke-password-toggle inline-flex flex-none items-center justify-center size-7 p-0 border-0 rounded-sm bg-transparent text-lafke-brand-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus disabled:text-lafke-disabled disabled:cursor-not-allowed"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          disabled={props.disabled}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </button>
      }
    />
  );
}

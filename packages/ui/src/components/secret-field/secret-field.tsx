import { useState, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import { TextField } from "../text-field";
import { CopyButton } from "../copy-button";
import { IconButton } from "../icon-button";
import { cn } from "../../utils/cn";
export interface SecretFieldProps {
  label: ReactNode;
  value: string;
  description?: ReactNode;
  disabled?: boolean;
  allowCopy?: boolean;
  className?: string;
  id?: string;
}
export function SecretField({
  label,
  value,
  disabled,
  description,
  id,
  className,
  allowCopy = true,
}: SecretFieldProps) {
  const [revealed, setRevealed] = useState<string | null>(null);
  const visible = !disabled && revealed === value;
  if (revealed !== null && !visible) setRevealed(null);
  const Icon = visible ? EyeOff : Eye;
  return (
    <TextField
      label={label}
      id={id}
      disabled={disabled}
      description={description}
      readOnly
      autoComplete="off"
      spellCheck={false}
      value={visible ? value : value ? "••••••••••••" : ""}
      className={cn("lafke-secret [&_input]:font-lafke-mono [&_.lafke-control]:pr-1.5", className)}
      endAdornment={
        <span className="lafke-secret__actions inline-flex items-center gap-1">
          <IconButton
            size="small"
            tone="secondary"
            className="border-transparent"
            aria-label={visible ? "Hide secret" : "Show secret"}
            aria-pressed={visible}
            disabled={disabled || !value}
            onClick={() => setRevealed(visible ? null : value)}
          >
            <Icon size={16} aria-hidden="true" />
          </IconButton>
          {allowCopy && (
            <CopyButton
              size="small"
              className="border-transparent"
              label="Copy secret"
              text={value}
              disabled={disabled || !value}
            />
          )}
        </span>
      }
    />
  );
}

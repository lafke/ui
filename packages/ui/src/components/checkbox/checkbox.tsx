import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./checkbox.css";

export interface CheckboxProps extends Omit<ComponentProps<typeof BaseCheckbox.Root>, "children"> {
  label: ReactNode;
  error?: boolean;
}

export function Checkbox({ label, error, className, indeterminate, ...props }: CheckboxProps) {
  return (
    <label
      className={cx("lafke-check", typeof className === "string" ? className : undefined)}
      data-invalid={error ? "" : undefined}
      data-disabled={props.disabled ? "" : undefined}
    >
      <BaseCheckbox.Root
        className="lafke-check__box"
        indeterminate={indeterminate}
        aria-invalid={error || undefined}
        {...props}
      >
        <BaseCheckbox.Indicator className="lafke-check__indicator">
          {indeterminate ? (
            <Minus size={14} strokeWidth={3} />
          ) : (
            <Check size={14} strokeWidth={3} />
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="lafke-check__label">{label}</span>
    </label>
  );
}

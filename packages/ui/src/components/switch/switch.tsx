import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./switch.css";

export interface SwitchProps extends Omit<ComponentProps<typeof BaseSwitch.Root>, "children"> {
  label: ReactNode;
  error?: boolean;
}

export function Switch({ label, error, className, ...props }: SwitchProps) {
  return (
    <label
      className={cx("lafke-switch", typeof className === "string" ? className : undefined)}
      data-invalid={error ? "" : undefined}
      data-disabled={props.disabled ? "" : undefined}
    >
      <BaseSwitch.Root className="lafke-switch__track" aria-invalid={error || undefined} {...props}>
        <BaseSwitch.Thumb className="lafke-switch__thumb" />
      </BaseSwitch.Root>
      <span>{label}</span>
    </label>
  );
}

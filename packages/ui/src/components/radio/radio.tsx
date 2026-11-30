import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./radio.css";

export function RadioGroup({ className, ...props }: ComponentProps<typeof BaseRadioGroup>) {
  return (
    <BaseRadioGroup
      className={cx("lafke-radio-group", typeof className === "string" ? className : undefined)}
      {...props}
    />
  );
}

export interface RadioProps extends Omit<ComponentProps<typeof BaseRadio.Root>, "children"> {
  label: ReactNode;
  error?: boolean;
}

export function Radio({ label, error, className, ...props }: RadioProps) {
  return (
    <label
      className={cx("lafke-radio", typeof className === "string" ? className : undefined)}
      data-invalid={error ? "" : undefined}
      data-disabled={props.disabled ? "" : undefined}
    >
      <BaseRadio.Root className="lafke-radio__box" aria-invalid={error || undefined} {...props}>
        <BaseRadio.Indicator className="lafke-radio__dot" />
      </BaseRadio.Root>
      <span>{label}</span>
    </label>
  );
}

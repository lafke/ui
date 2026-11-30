import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ComponentProps } from "react";
import { cx } from "../../utils/cx";
import "./toggle-button.css";

export type ToggleButtonProps = ComponentProps<typeof BaseToggle>;

export function ToggleButton({ className, ...props }: ToggleButtonProps) {
  return (
    <BaseToggle
      className={cx("lafke-toggle-button", typeof className === "string" ? className : undefined)}
      {...props}
    />
  );
}

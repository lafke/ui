import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./keyboard-key.css";

export type KeyboardKeySize = "small" | "medium" | "large";

export interface KeyboardKeyProps extends HTMLAttributes<HTMLElement> {
  size?: KeyboardKeySize;
  /** Draws the 1px border. Turn it off for a flat key; the size does not change. */
  bordered?: boolean;
}

export function KeyboardKey({
  size = "medium",
  bordered = true,
  className,
  ...props
}: KeyboardKeyProps) {
  return (
    <kbd
      className={cx("lafke-kbd", className)}
      data-size={size}
      data-bordered={bordered ? "" : undefined}
      {...props}
    />
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export type KeyboardKeySize = "small" | "medium" | "large";

export interface KeyboardKeyProps extends HTMLAttributes<HTMLElement> {
  size?: KeyboardKeySize;
  /** Draws the 1px border. Turn it off for a flat key; the size does not change. */
  bordered?: boolean;
}

const sizes = {
  small: "min-w-5 h-5 px-1.5 text-xs",
  medium: "min-w-7 h-7 px-2 text-xs",
  large: "min-w-9 h-9 px-2.5 rounded-md text-sm",
} satisfies Record<KeyboardKeySize, string>;
export function KeyboardKey({
  size = "medium",
  bordered = true,
  className,
  ...props
}: KeyboardKeyProps) {
  return (
    <kbd
      className={cn(
        "lafke-kbd inline-flex items-center justify-center box-border py-0 border border-solid border-transparent rounded-sm bg-lafke-brand-50 text-lafke-default font-lafke-sans font-normal whitespace-nowrap data-[bordered]:border-lafke-line",
        sizes[size],
        className,
      )}
      data-size={size}
      data-bordered={bordered ? "" : undefined}
      {...props}
    />
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Lay the buttons out in a row (the default) or a column. */
  orientation?: "horizontal" | "vertical";
  /**
   * Joins the buttons into one control: they touch, share their borders, and only the outer
   * corners are rounded. Turn it off for a plain row with a gap.
   */
  attached?: boolean;
}

/**
 * A set of related actions, such as Button, IconButton or a menu trigger. Name the group with
 * `aria-label` when its buttons only make sense together.
 */
export function ButtonGroup({
  orientation = "horizontal",
  attached = true,
  className,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={cn(
        "lafke-button-group inline-flex items-center gap-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[attached]:gap-0",
        className,
      )}
      data-orientation={orientation}
      data-attached={attached ? "" : undefined}
      {...props}
    />
  );
}

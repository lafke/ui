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

// Overlap one border. Only focus raises a child, so hover never covers the next divider.
// A raised child paints the divider itself when the next button is filled.
const attachedClasses = {
  horizontal: cn(
    "[&>*+*]:-ml-px [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none",
    "[&>:is([data-tone=primary],[data-tone=danger]):not(:first-child):not(:disabled)]:border-l-lafke-divider-inverse",
    "[&>:focus-visible:has(+:is([data-tone=primary],[data-tone=danger]):enabled)]:border-r-lafke-divider-inverse",
  ),
  vertical: cn(
    "[&>*+*]:-mt-px [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none",
    "[&>:is([data-tone=primary],[data-tone=danger]):not(:first-child):not(:disabled)]:border-t-lafke-divider-inverse",
    "[&>:focus-visible:has(+:is([data-tone=primary],[data-tone=danger]):enabled)]:border-b-lafke-divider-inverse",
  ),
} satisfies Record<NonNullable<ButtonGroupProps["orientation"]>, string>;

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
        attached && "[&>*]:relative [&>*:focus-visible]:z-1",
        attached && attachedClasses[orientation],
        className,
      )}
      data-orientation={orientation}
      data-attached={attached ? "" : undefined}
      {...props}
    />
  );
}

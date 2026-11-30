import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./button-group.css";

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
      className={cx("lafke-button-group", className)}
      data-orientation={orientation}
      data-attached={attached ? "" : undefined}
      {...props}
    />
  );
}

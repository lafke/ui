import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./toolbar.css";

type WithClass<T extends { className?: unknown }> = Omit<T, "className"> & { className?: string };

export interface ToolbarProps extends Omit<
  WithClass<ComponentProps<typeof BaseToolbar.Root>>,
  "title"
> {
  /** Text at the start, such as a title or "3 items selected". */
  title?: ReactNode;
  /** Tints the toolbar, for a selection. */
  selection?: boolean;
}

export function Toolbar({ title, selection, className, children, ...props }: ToolbarProps) {
  return (
    <BaseToolbar.Root
      className={cx("lafke-toolbar", className)}
      data-selection={selection ? "" : undefined}
      {...props}
    >
      {title ? <span className="lafke-toolbar__title">{title}</span> : null}
      <div className="lafke-toolbar__actions">{children}</div>
    </BaseToolbar.Root>
  );
}

export function ToolbarButton({
  danger,
  className,
  ...props
}: WithClass<ComponentProps<typeof BaseToolbar.Button>> & { danger?: boolean }) {
  return (
    <BaseToolbar.Button
      className={cx("lafke-toolbar__button", className)}
      data-danger={danger ? "" : undefined}
      {...props}
    />
  );
}

export const ToolbarSeparator = BaseToolbar.Separator;

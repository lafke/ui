import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";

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
      className={cn(
        "lafke-toolbar flex items-center justify-between gap-4 box-border py-2 px-3 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans data-[selection]:bg-lafke-surface-selected",
        className,
      )}
      data-selection={selection ? "" : undefined}
      {...props}
    >
      {title ? <span className="lafke-toolbar__title text-sm">{title}</span> : null}
      <div className="lafke-toolbar__actions flex gap-2">{children}</div>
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
      className={cn(
        "lafke-toolbar__button hover:not-data-[disabled]:bg-lafke-surface-hover h-(--lafke-control-sm) py-0 px-2.5 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal text-xs cursor-pointer data-[danger]:text-lafke-danger focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
        className,
      )}
      data-danger={danger ? "" : undefined}
      {...props}
    />
  );
}

export const ToolbarSeparator = BaseToolbar.Separator;

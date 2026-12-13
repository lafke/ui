import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { Fragment, isValidElement, type ComponentProps } from "react";
import { buttonBase } from "../../utils/slots";
import { cn } from "../../utils/cn";

export type ToggleButtonProps = ComponentProps<typeof BaseToggle>;

export function ToggleButton({ className, children, ...props }: ToggleButtonProps) {
  return (
    <BaseToggle
      className={cn(
        "lafke-toggle-button",
        buttonBase,
        "min-w-(--lafke-control-md) h-(--lafke-control-md) py-0 px-3 [&_svg]:size-4 border-lafke-line-strong contrast-more:border-lafke-control-line bg-lafke-surface text-lafke-default font-lafke-sans font-medium text-sm whitespace-nowrap transition-[background-color,border-color,color]",
        "not-data-disabled:hover:bg-lafke-surface-hover not-data-disabled:active:bg-lafke-surface-active",
        "data-[pressed]:not-data-disabled:border-lafke-primary/25 data-[pressed]:not-data-disabled:bg-lafke-surface-selected data-[pressed]:not-data-disabled:text-lafke-primary",
        "data-[pressed]:not-data-disabled:hover:bg-lafke-primary/10 data-[pressed]:not-data-disabled:active:bg-lafke-primary/15 contrast-more:data-[pressed]:not-data-disabled:border-lafke-primary",
        "data-[disabled]:border-lafke-line data-[disabled]:bg-lafke-surface-disabled data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed data-[disabled]:data-[pressed]:bg-lafke-surface-active",
        // A lone element is an icon, so an svg one leaves the button square.
        isValidElement(children) && children.type !== Fragment && "has-[>svg]:px-0",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    >
      {children}
    </BaseToggle>
  );
}

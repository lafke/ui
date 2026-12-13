import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";

export type ToggleButtonProps = ComponentProps<typeof BaseToggle>;

export function ToggleButton({ className, ...props }: ToggleButtonProps) {
  return (
    <BaseToggle
      className={cn(
        "lafke-toggle-button data-[disabled]:data-[pressed]:border-lafke-disabled inline-flex items-center justify-center box-border min-w-(--lafke-control-md) h-(--lafke-control-md) py-0 px-3 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default data-[pressed]:not-data-disabled:text-lafke-primary font-lafke-sans font-medium text-sm cursor-pointer hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1 data-[pressed]:border-lafke-primary data-[pressed]:bg-lafke-surface-selected data-[disabled]:bg-lafke-surface-disabled data-[disabled]:border-lafke-line data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    />
  );
}

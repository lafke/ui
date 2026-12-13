import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { useResetKey } from "../../utils/form";

const trackClasses = cn(
  "lafke-switch__track inline-flex flex-none items-center box-border w-10 h-6 m-0 p-[3px] border border-solid border-transparent rounded-full bg-lafke-control-line",
  "[cursor:inherit] transition-[background-color] duration-150 ease-in-out not-data-disabled:not-data-checked:hover:bg-lafke-line-hover",
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
  "data-[checked]:bg-lafke-primary data-[disabled]:bg-lafke-surface-disabled group/track",
  "group-data-invalid/switch:border-lafke-danger",
);

export interface SwitchProps extends Omit<ComponentProps<typeof BaseSwitch.Root>, "children"> {
  label: ReactNode;
  error?: boolean;
}

export function Switch({ label, error, className, ...props }: SwitchProps) {
  const [root, resetKey] = useResetKey<HTMLLabelElement>();
  return (
    <label
      ref={root}
      className={cn(
        "lafke-switch inline-flex items-center align-middle gap-2.5 text-lafke-default font-lafke-sans font-normal text-sm cursor-pointer data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed group/switch",
        typeof className === "string" ? className : undefined,
      )}
      data-invalid={error ? "" : undefined}
      data-disabled={props.disabled ? "" : undefined}
    >
      <BaseSwitch.Root
        key={resetKey}
        className={trackClasses}
        aria-invalid={error || undefined}
        {...props}
      >
        <BaseSwitch.Thumb className="lafke-switch__thumb size-4 rounded-full bg-lafke-on-primary data-checked:translate-x-4 transition-[translate] motion-reduce:transition-none duration-150 ease-in-out group-data-disabled/track:bg-lafke-disabled" />
      </BaseSwitch.Root>
      <span>{label}</span>
    </label>
  );
}

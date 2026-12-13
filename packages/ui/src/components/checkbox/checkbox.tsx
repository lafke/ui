import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";

const boxClasses = cn(
  "lafke-check__box inline-flex flex-none items-center justify-center box-border size-5 m-0 p-0 border border-solid border-lafke-control-line rounded-sm bg-lafke-surface text-lafke-on-primary",
  "[cursor:inherit] [&:where(:hover[data-unchecked]:not(:focus,[data-disabled]))]:border-lafke-line-hover data-unchecked:not-data-disabled:hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
  "data-[disabled]:bg-lafke-surface-disabled data-[disabled]:border-lafke-line data-checked:border-lafke-primary data-checked:bg-lafke-primary",
  "data-indeterminate:border-lafke-primary data-indeterminate:bg-lafke-primary group-data-invalid/check:border-lafke-danger group-data-invalid/check:focus-visible:outline-lafke-danger",
  "data-disabled:data-checked:bg-lafke-disabled data-disabled:data-checked:border-lafke-disabled data-disabled:data-indeterminate:bg-lafke-disabled data-disabled:data-indeterminate:border-lafke-disabled",
);

export interface CheckboxProps extends Omit<ComponentProps<typeof BaseCheckbox.Root>, "children"> {
  label: ReactNode;
  error?: boolean;
}

export function Checkbox({ label, error, className, indeterminate, ...props }: CheckboxProps) {
  return (
    <label
      className={cn(
        "lafke-check inline-flex items-center align-middle gap-2.5 text-lafke-default font-lafke-sans font-normal text-sm cursor-pointer data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed group/check",
        typeof className === "string" ? className : undefined,
      )}
      data-invalid={error ? "" : undefined}
      data-disabled={props.disabled ? "" : undefined}
    >
      <BaseCheckbox.Root
        className={boxClasses}
        indeterminate={indeterminate}
        aria-invalid={error || undefined}
        {...props}
      >
        <BaseCheckbox.Indicator className="lafke-check__indicator inline-flex data-[unchecked]:hidden">
          {indeterminate ? (
            <Minus size={14} strokeWidth={3} />
          ) : (
            <Check size={14} strokeWidth={3} />
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="lafke-check__label">{label}</span>
    </label>
  );
}

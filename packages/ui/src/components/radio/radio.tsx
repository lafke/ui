import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";

const boxClasses = cn(
  "lafke-radio__box inline-flex flex-none items-center justify-center box-border size-5 m-0 p-0 border border-solid border-lafke-control-line rounded-full bg-lafke-surface",
  "[cursor:inherit] [&:where(:hover[data-unchecked]:not(:focus,[data-disabled]))]:border-lafke-line-hover data-unchecked:not-data-disabled:hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
  "focus:not-data-disabled:border-lafke-primary data-checked:bg-lafke-primary data-disabled:bg-lafke-surface-disabled data-disabled:border-lafke-line",
  "data-disabled:data-checked:bg-lafke-disabled",
  "aria-invalid:border-lafke-danger aria-invalid:focus-visible:outline-lafke-danger aria-invalid:focus:border-lafke-danger group-data-invalid/radio:data-checked:bg-lafke-danger",
);

export function RadioGroup({ className, ...props }: ComponentProps<typeof BaseRadioGroup>) {
  return (
    <BaseRadioGroup
      className={cn(
        "lafke-radio-group flex flex-col gap-3",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    />
  );
}

export interface RadioProps extends Omit<ComponentProps<typeof BaseRadio.Root>, "children"> {
  label: ReactNode;
  error?: boolean;
}

export function Radio({ label, error, className, ...props }: RadioProps) {
  return (
    <label
      className={cn(
        "lafke-radio inline-flex items-center align-middle gap-2.5 text-lafke-default font-lafke-sans font-normal text-sm cursor-pointer data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed group/radio",
        typeof className === "string" ? className : undefined,
      )}
      data-invalid={error ? "" : undefined}
      data-disabled={props.disabled ? "" : undefined}
    >
      <BaseRadio.Root className={boxClasses} aria-invalid={error || undefined} {...props}>
        <BaseRadio.Indicator className="lafke-radio__dot size-2 rounded-full bg-lafke-on-primary data-[unchecked]:hidden" />
      </BaseRadio.Root>
      <span>{label}</span>
    </label>
  );
}

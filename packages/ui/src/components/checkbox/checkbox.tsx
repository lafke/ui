import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { useResetKey } from "../../utils/form";
import { checkboxClasses } from "../../utils/slots";

const boxClasses = cn("lafke-check__box", checkboxClasses);

export interface CheckboxProps extends Omit<ComponentProps<typeof BaseCheckbox.Root>, "children"> {
  label: ReactNode;
  error?: boolean;
}

export function Checkbox({ label, error, className, indeterminate, ...props }: CheckboxProps) {
  const [root, resetKey] = useResetKey<HTMLLabelElement>();
  return (
    <label
      ref={root}
      className={cn(
        "lafke-check inline-flex items-center align-middle min-h-6 pointer-coarse:min-h-11 gap-2 text-lafke-default font-lafke-sans font-normal text-sm cursor-pointer data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed group/check",
        typeof className === "string" ? className : undefined,
      )}
      data-invalid={error ? "" : undefined}
      data-disabled={props.disabled ? "" : undefined}
    >
      <BaseCheckbox.Root
        key={resetKey}
        className={boxClasses}
        indeterminate={indeterminate}
        aria-invalid={error || undefined}
        {...props}
      >
        <BaseCheckbox.Indicator className="lafke-check__indicator inline-flex data-[unchecked]:hidden">
          {indeterminate ? (
            <Minus size={12} strokeWidth={2.5} />
          ) : (
            <Check size={12} strokeWidth={2.5} />
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="lafke-check__label">{label}</span>
    </label>
  );
}

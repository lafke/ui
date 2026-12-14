import { cn } from "../../utils/cn";
import { OTPField as BaseOtpField } from "@base-ui/react/otp-field";
import type { ComponentProps, ReactNode } from "react";
import { useResetKey } from "../../utils/form";
import { Field } from "../field";

const cellClasses = cn(
  "lafke-otp__cell box-border size-(--lafke-control-md) min-w-0 tabular-nums p-0 border border-solid border-lafke-line-strong contrast-more:border-lafke-control-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal text-base text-center appearance-none shadow-none",
  "disabled:bg-lafke-surface-disabled disabled:border-lafke-line disabled:cursor-not-allowed",
  "focus:outline-2 focus:outline-solid focus:outline-lafke-focus focus:outline-offset-1",
  "aria-invalid:border-lafke-danger aria-invalid:focus:outline-lafke-danger",
);

export interface OtpInputProps extends Omit<
  ComponentProps<typeof BaseOtpField.Root>,
  "children" | "className" | "length" | "id"
> {
  label: ReactNode;
  length?: number;
  description?: ReactNode;
  error?: ReactNode;
  /**
   * While the code has an error, Backspace or Delete in the last cell empties every cell and
   * moves to the first one. It does nothing else without an error or in the other cells.
   */
  clearAllOnDelete?: boolean;
  id?: string;
  className?: string;
}

export function OtpInput({
  label,
  length = 6,
  description,
  error,
  clearAllOnDelete = false,
  id,
  className,
  disabled,
  ...props
}: OtpInputProps) {
  const [first, resetKey] = useResetKey<HTMLInputElement>();
  return (
    <Field
      label={label}
      description={description}
      error={error}
      disabled={disabled}
      id={id}
      className={className}
    >
      {({ id: firstId, describedBy, invalid }) => (
        <BaseOtpField.Root
          key={resetKey}
          id={firstId}
          length={length}
          disabled={disabled}
          className="lafke-otp flex gap-2"
          aria-describedby={describedBy}
          {...props}
        >
          {Array.from({ length }, (_, index) => (
            <BaseOtpField.Input
              key={index}
              ref={index ? undefined : first}
              className={cellClasses}
              // Base UI names the first cell from the label and ignores an aria-label there.
              aria-label={index ? `Digit ${index + 1} of ${length}` : undefined}
              aria-invalid={invalid || undefined}
              onKeyDown={(event) => {
                if (!clearAllOnDelete || !invalid || index !== length - 1) return;
                if (event.key !== "Backspace" && event.key !== "Delete") return;
                // Base UI empties the field on Ctrl+Backspace and runs after this handler, so
                // it reads the key press as that one and reports the change as usual.
                Object.assign(event, { key: "Backspace", ctrlKey: true, altKey: false });
              }}
            />
          ))}
        </BaseOtpField.Root>
      )}
    </Field>
  );
}

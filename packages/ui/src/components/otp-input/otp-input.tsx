import { cn } from "../../utils/cn";
import { OTPField as BaseOtpField } from "@base-ui/react/otp-field";
import type { ComponentProps, ReactNode } from "react";
import { Field } from "../field";

const cellClasses = cn(
  "lafke-otp__cell box-border size-(--lafke-control-md) min-w-0 tabular-nums p-0 border border-solid border-lafke-line-strong contrast-more:border-lafke-control-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal text-base text-center appearance-none shadow-none",
  "[&:where(:enabled:hover:not(:focus))]:border-lafke-line-hover disabled:bg-lafke-surface-disabled disabled:border-lafke-line disabled:cursor-not-allowed",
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
  id?: string;
  className?: string;
}

export function OtpInput({
  label,
  length = 6,
  description,
  error,
  id,
  className,
  disabled,
  ...props
}: OtpInputProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      disabled={disabled}
      id={id}
      className={className}
    >
      {({ describedBy, invalid }) => (
        <BaseOtpField.Root
          length={length}
          disabled={disabled}
          className="lafke-otp flex gap-2"
          aria-describedby={describedBy}
          {...props}
        >
          {Array.from({ length }, (_, index) => (
            <BaseOtpField.Input
              key={index}
              className={cellClasses}
              aria-label={`Digit ${index + 1} of ${length}`}
              aria-invalid={invalid || undefined}
            />
          ))}
        </BaseOtpField.Root>
      )}
    </Field>
  );
}

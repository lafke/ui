import { OTPField as BaseOtpField } from "@base-ui/react/otp-field";
import type { ComponentProps, ReactNode } from "react";
import { Field } from "../field";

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
              className="lafke-otp__cell box-border w-10 h-11 p-0 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal text-base text-center appearance-none shadow-none enabled:hover:border-lafke-primary disabled:bg-lafke-surface-muted disabled:border-lafke-line disabled:cursor-not-allowed"
              aria-label={`Digit ${index + 1} of ${length}`}
              aria-invalid={invalid || undefined}
            />
          ))}
        </BaseOtpField.Root>
      )}
    </Field>
  );
}

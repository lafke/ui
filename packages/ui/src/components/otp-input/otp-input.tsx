import { OTPField as BaseOtpField } from "@base-ui/react/otp-field";
import type { ComponentProps, ReactNode } from "react";
import { Field } from "../field";
import "./otp-input.css";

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
          className="lafke-otp"
          aria-describedby={describedBy}
          {...props}
        >
          {Array.from({ length }, (_, index) => (
            <BaseOtpField.Input
              key={index}
              className="lafke-otp__cell"
              aria-label={`Digit ${index + 1} of ${length}`}
              aria-invalid={invalid || undefined}
            />
          ))}
        </BaseOtpField.Root>
      )}
    </Field>
  );
}

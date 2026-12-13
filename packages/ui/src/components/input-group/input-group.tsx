import type { ReactNode } from "react";
import { TextField, type TextFieldProps } from "../text-field";
import { cn } from "../../utils/cn";
export interface InputGroupProps extends Omit<
  TextFieldProps,
  "prefix" | "startAdornment" | "endAdornment"
> {
  prefix?: ReactNode;
  suffix?: ReactNode;
}
const addon =
  "lafke-input-group__addon inline-flex flex-none items-center self-stretch px-3 border-0 border-solid border-lafke-line-strong group-data-disabled/field:border-lafke-line bg-lafke-canvas text-lafke-muted text-sm group-data-disabled/field:text-lafke-disabled";
export function InputGroup({ prefix, suffix, className, ...props }: InputGroupProps) {
  return (
    <TextField
      {...props}
      className={cn(
        "lafke-input-group [&_.lafke-control]:overflow-hidden",
        prefix != null && "[&_.lafke-control]:pl-0",
        suffix != null && "[&_.lafke-control]:pr-0",
        className,
      )}
      startAdornment={prefix != null && <span className={cn(addon, "border-r")}>{prefix}</span>}
      endAdornment={suffix != null && <span className={cn(addon, "border-l")}>{suffix}</span>}
    />
  );
}

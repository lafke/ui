import { Check, Copy } from "lucide-react";
import { cn } from "../../utils/cn";
import { useCopy } from "../../utils/use-copy";
import { IconButton, type IconButtonProps } from "../icon-button";

export interface CopyButtonProps extends Omit<
  IconButtonProps,
  "children" | "aria-label" | "onClick" | "type"
> {
  text: string;
  label?: string;
  copiedLabel?: string;
}
export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  tone = "secondary",
  size = "small",
  className,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopy(text);
  const Icon = copied ? Check : Copy;
  return (
    <IconButton
      {...props}
      className={cn("lafke-copy-button", copied && "text-lafke-success", className)}
      tone={tone}
      size={size}
      type="button"
      aria-label={copied ? copiedLabel : label}
      onClick={copy}
    >
      <Icon size={16} aria-hidden="true" />
      <span role="status" className="lafke-copy-button__status sr-only">
        {copied ? copiedLabel : null}
      </span>
    </IconButton>
  );
}

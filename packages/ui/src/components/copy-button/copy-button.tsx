import { Check, Copy } from "lucide-react";
import { cn } from "../../utils/cn";
import { useCopy } from "../../utils/use-copy";
import { IconButton, type IconButtonProps } from "../icon-button";

const iconClasses =
  "lafke-copy-button__icon absolute inset-0 size-full transition-[scale,opacity] duration-200 ease-out motion-reduce:transition-none";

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
  className,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopy(text);

  return (
    <IconButton
      {...props}
      className={cn(
        "lafke-copy-button",
        copied && tone === "secondary" && "text-lafke-success",
        className,
      )}
      tone={tone}
      type="button"
      aria-label={copied ? copiedLabel : label}
      onClick={copy}
    >
      <span className="lafke-copy-button__icons relative flex-none size-4" aria-hidden="true">
        <Copy className={cn(iconClasses, copied && "scale-50 opacity-0")} />
        <Check className={cn(iconClasses, !copied && "scale-50 opacity-0")} />
      </span>
      <span role="status" className="lafke-copy-button__status sr-only">
        {copied ? copiedLabel : null}
      </span>
    </IconButton>
  );
}

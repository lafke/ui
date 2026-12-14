import { useLayoutEffect } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../../utils/cn";
import { useCopy } from "../../utils/use-copy";
import { IconButton, type IconButtonProps } from "../icon-button";

const iconClasses =
  "lafke-copy-button__icon absolute inset-0 size-full transition-[scale,opacity] duration-200 ease-out motion-reduce:transition-none";

// Overlap the labels so a longer confirmation never shifts nearby content.
const wordClasses =
  "lafke-copy-button__word [grid-area:1_/_1] motion-reduce:transition-none transition-opacity duration-200 ease-out";

export interface CopyButtonProps extends Omit<
  IconButtonProps,
  "children" | "aria-label" | "onClick" | "type"
> {
  /** The text to copy, or a function that makes it at the click, for text that is long to build. */
  text: string | (() => string);
  /** Display the label alongside the icon. */
  showLabel?: boolean;
  /** Unframed action for a dark code surface. */
  variant?: "default" | "code";
  "aria-label"?: string;
  onCopiedChange?: (copied: boolean) => void;
  label?: string;
  copiedLabel?: string;
}
export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  tone = "secondary",
  size,
  variant = "default",
  showLabel = false,
  "aria-label": accessibleLabel,
  onCopiedChange,
  className,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopy(text);

  useLayoutEffect(() => {
    onCopiedChange?.(copied);
  }, [copied, onCopiedChange]);
  const code = variant === "code";
  const name = copied ? copiedLabel : (accessibleLabel ?? label);
  const contents = (
    <>
      <span
        className={cn(
          "lafke-copy-button__icons relative flex-none",
          code ? "lafke-code__icons size-4.5" : "size-4",
        )}
        aria-hidden="true"
      >
        <Copy
          className={cn(
            iconClasses,
            code && "lafke-code__icon lafke-code__icon--copy",
            copied && "scale-50 opacity-0",
          )}
        />
        <Check
          className={cn(
            iconClasses,
            code && "lafke-code__icon lafke-code__icon--check",
            !copied && "scale-50 opacity-0",
          )}
        />
      </span>
      {showLabel && (
        <span
          className={cn(
            "lafke-copy-button__label inline-grid text-left",
            code && "lafke-code__label",
          )}
          aria-hidden="true"
        >
          <span
            className={cn(
              wordClasses,
              code && "lafke-code__word lafke-code__word--copy",
              copied && "opacity-0",
            )}
          >
            {label}
          </span>
          <span
            className={cn(
              wordClasses,
              code && "lafke-code__word lafke-code__word--copied",
              !copied && "opacity-0",
            )}
          >
            {copiedLabel}
          </span>
        </span>
      )}
      <span role="status" className="lafke-copy-button__status sr-only">
        {copied ? copiedLabel : null}
      </span>
    </>
  );
  if (code) {
    return (
      <button
        {...props}
        type="button"
        aria-label={name}
        onClick={copy}
        className={cn(
          "lafke-copy-button lafke-code__copy inline-flex items-center gap-2 p-0 border-0 bg-transparent text-lafke-on-primary font-lafke-sans font-normal text-xs cursor-pointer motion-reduce:transition-none transition-[color] duration-150 ease-in-out enabled:hover:text-lafke-inverse-muted focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-inverse-muted focus-visible:-outline-offset-2 focus-visible:rounded-sm disabled:cursor-not-allowed disabled:opacity-50",
          !showLabel && "lafke-code__copy--icon size-6 justify-center",
          className,
        )}
      >
        {contents}
      </button>
    );
  }
  return (
    <IconButton
      {...props}
      size={size}
      className={cn(
        "lafke-copy-button",
        showLabel && "w-auto px-3 gap-2 font-lafke-sans text-sm",
        copied && tone === "secondary" && "text-lafke-success",
        className,
      )}
      tone={tone}
      type="button"
      aria-label={name}
      onClick={copy}
    >
      {contents}
    </IconButton>
  );
}

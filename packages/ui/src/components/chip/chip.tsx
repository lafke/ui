import { X } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  /** Shows a remove control that calls this handler. */
  onRemove?: () => void;
  /** Rounds the ends all the way. */
  pill?: boolean;
}

export function Chip({
  selected,
  onRemove,
  pill,
  className,
  children,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <span
      className="lafke-chip-wrap relative inline-flex items-center"
      data-removable={onRemove ? "" : undefined}
    >
      <button
        type={type}
        className={cn(
          "lafke-chip inline-flex items-center box-border h-8 py-0 px-3.5 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal text-sm cursor-pointer",
          "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
          "data-[selected]:border-lafke-primary data-[selected]:bg-lafke-primary data-[selected]:text-lafke-on-primary",
          "disabled:bg-lafke-surface-disabled disabled:text-lafke-disabled disabled:cursor-not-allowed peer",
          "enabled:not-data-selected:hover:bg-lafke-surface-hover enabled:data-selected:hover:border-lafke-primary-hover enabled:data-selected:hover:bg-lafke-primary-hover",
          pill && "rounded-full",
          onRemove && "pr-8.5",
          className,
        )}
        aria-pressed={selected}
        data-selected={selected ? "" : undefined}
        {...props}
      >
        {children}
      </button>
      {onRemove ? (
        <button
          type="button"
          className="lafke-chip__remove absolute right-2.5 inline-flex p-0 border-0 bg-transparent text-lafke-default cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:rounded-full peer-data-selected:text-lafke-on-primary"
          aria-label={`Remove ${typeof children === "string" ? children : "chip"}`}
          disabled={props.disabled}
          onClick={onRemove}
        >
          <X size={12} aria-hidden="true" />
        </button>
      ) : null}
    </span>
  );
}

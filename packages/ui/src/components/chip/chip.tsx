import { X } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./chip.css";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  /** Shows a remove control that calls this handler. */
  onRemove?: () => void;
}

export function Chip({
  selected,
  onRemove,
  className,
  children,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <span className="lafke-chip-wrap" data-removable={onRemove ? "" : undefined}>
      <button
        type={type}
        className={cx("lafke-chip", className)}
        aria-pressed={selected}
        data-selected={selected ? "" : undefined}
        {...props}
      >
        {children}
      </button>
      {onRemove ? (
        <button
          type="button"
          className="lafke-chip__remove"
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

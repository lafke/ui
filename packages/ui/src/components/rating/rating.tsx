import { Heart, Star } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { cn } from "../../utils/cn";

export interface RatingProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  /** The shape of each item. Both are filled in the brand blue. */
  icon?: "star" | "heart";
  disabled?: boolean;
  readOnly?: boolean;
  /** The accessible name of the group. */
  "aria-label": string;
  className?: string;
}

export function Rating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  icon = "star",
  disabled,
  readOnly,
  className,
  "aria-label": label,
}: RatingProps) {
  const [inner, setInner] = useState(defaultValue);
  const [preview, setPreview] = useState<number | null>(null);
  const current = value ?? inner;
  const interactive = !disabled && !readOnly;
  const highlighted = interactive ? (preview ?? current) : current;
  const Icon = icon === "heart" ? Heart : Star;

  function set(next: number) {
    if (!interactive) return;
    const clamped = Math.min(max, Math.max(0, next));
    setPreview(null);
    setInner(clamped);
    onValueChange?.(clamped);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") set(current + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") set(current - 1);
    else if (event.key === "Home") set(0);
    else if (event.key === "End") set(max);
    else if (/^\d$/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey)
      set(Number(event.key));
    else return;
    event.preventDefault();
  }

  return (
    <div
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={current}
      aria-valuetext={`${current} of ${max}`}
      aria-disabled={disabled || undefined}
      aria-readonly={readOnly || undefined}
      tabIndex={interactive ? 0 : -1}
      className={cn(
        "lafke-rating inline-flex w-fit align-middle text-lafke-primary focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-2 focus-visible:rounded-sm data-[disabled]:text-lafke-disabled",
        className,
      )}
      data-disabled={disabled ? "" : undefined}
      data-icon={icon}
      onPointerLeave={() => setPreview(null)}
      onPointerCancel={() => setPreview(null)}
      onKeyDown={onKeyDown}
    >
      {Array.from({ length: max }, (_, index) => (
        <button
          key={index}
          type="button"
          tabIndex={-1}
          aria-label={`${index + 1} of ${max}`}
          disabled={!interactive}
          className="lafke-rating__star inline-flex size-6 pointer-coarse:size-11 items-center justify-center p-0 border-0 bg-transparent text-inherit cursor-pointer disabled:cursor-default"
          onPointerEnter={(event) => {
            if (interactive && event.pointerType === "mouse") setPreview(index + 1);
          }}
          data-filled={index < current ? "" : undefined}
          onClick={() => set(index + 1 === current ? 0 : index + 1)}
        >
          <Icon
            size={18}
            strokeWidth={1.75}
            aria-hidden="true"
            data-highlighted={index < highlighted ? "" : undefined}
            className="lafke-rating__icon pointer-events-none fill-lafke-surface-muted stroke-lafke-line-strong contrast-more:stroke-lafke-control-line data-highlighted:fill-current data-highlighted:stroke-current motion-safe:transition-colors duration-100 ease-in-out"
          />
        </button>
      ))}
    </div>
  );
}

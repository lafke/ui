import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";

const thumbClasses = cn(
  "lafke-slider__thumb box-border size-4.5 border border-solid border-lafke-primary rounded-full bg-lafke-surface",
  "has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-lafke-focus has-focus-visible:outline-offset-2",
  "group-data-invalid/slider:border-lafke-danger group-data-disabled/slider:border-lafke-disabled group-data-disabled/slider:bg-lafke-line",
);

export interface SliderProps extends Omit<
  ComponentProps<typeof BaseSlider.Root>,
  "children" | "className"
> {
  label: ReactNode;
  error?: boolean;
  className?: string;
}

/** A single value, or a range when `value` or `defaultValue` is an array. */
export function Slider({ label, error, className, ...props }: SliderProps) {
  const value = props.value ?? props.defaultValue ?? 0;
  const thumbs = Array.isArray(value) ? value.length : 1;
  return (
    <BaseSlider.Root
      className={cn("lafke-slider block w-full font-lafke-sans group/slider", className)}
      data-invalid={error ? "" : undefined}
      {...props}
    >
      <div className="lafke-slider__header flex justify-between mb-1">
        <BaseSlider.Label className="lafke-slider__label text-lafke-default text-sm">
          {label}
        </BaseSlider.Label>
        <BaseSlider.Value className="lafke-slider__value tabular-nums text-lafke-muted text-xs" />
      </div>
      <BaseSlider.Control className="lafke-slider__control flex items-center h-6 pointer-coarse:h-11 touch-none">
        <BaseSlider.Track className="lafke-slider__track relative w-full h-1 rounded-xs bg-lafke-surface-muted">
          <BaseSlider.Indicator className="lafke-slider__indicator rounded-xs bg-lafke-primary group-data-disabled/slider:bg-lafke-disabled" />
          {Array.from({ length: thumbs }, (_, index) => (
            <BaseSlider.Thumb key={index} index={index} className={thumbClasses} />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}

export function RangeSlider({ defaultValue, value, ...props }: SliderProps) {
  return (
    <Slider
      {...props}
      value={value}
      defaultValue={value === undefined ? (defaultValue ?? [20, 80]) : undefined}
    />
  );
}

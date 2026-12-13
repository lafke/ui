import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";

const thumbClasses = cn(
  "lafke-slider__thumb box-border size-4 border border-solid border-lafke-line-strong contrast-more:border-lafke-control-line rounded-full bg-lafke-surface",
  "data-dragging:border-lafke-primary has-focus-visible:border-lafke-primary has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-lafke-focus has-focus-visible:outline-offset-2",
  "group-data-invalid/slider:border-lafke-danger group-data-invalid/slider:has-focus-visible:outline-lafke-danger",
  "group-data-disabled/slider:border-lafke-line-strong group-data-disabled/slider:bg-lafke-surface-muted",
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
      <div className="lafke-slider__header flex items-baseline justify-between gap-2 mb-1 pointer-coarse:mb-3">
        <BaseSlider.Label className="lafke-slider__label text-lafke-default text-sm group-data-disabled/slider:text-lafke-disabled">
          {label}
        </BaseSlider.Label>
        <BaseSlider.Value className="lafke-slider__value shrink-0 tabular-nums text-lafke-muted text-xs group-data-invalid/slider:text-lafke-danger group-data-disabled/slider:text-lafke-disabled" />
      </div>
      <BaseSlider.Control className="lafke-slider__control flex items-center h-6 pointer-coarse:h-11 touch-none cursor-pointer group-data-disabled/slider:cursor-not-allowed">
        <BaseSlider.Track className="lafke-slider__track relative w-full h-1 rounded-full bg-lafke-line contrast-more:bg-lafke-control-line">
          <BaseSlider.Indicator className="lafke-slider__indicator rounded-full bg-lafke-primary group-data-invalid/slider:bg-lafke-danger group-data-disabled/slider:bg-lafke-line-strong" />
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

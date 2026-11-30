import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./slider.css";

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
      className={cx("lafke-slider", className)}
      data-invalid={error ? "" : undefined}
      {...props}
    >
      <div className="lafke-slider__header">
        <BaseSlider.Label className="lafke-slider__label">{label}</BaseSlider.Label>
        <BaseSlider.Value className="lafke-slider__value" />
      </div>
      <BaseSlider.Control className="lafke-slider__control">
        <BaseSlider.Track className="lafke-slider__track">
          <BaseSlider.Indicator className="lafke-slider__indicator" />
          {Array.from({ length: thumbs }, (_, index) => (
            <BaseSlider.Thumb key={index} index={index} className="lafke-slider__thumb" />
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

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./segmented-control.css";

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  /** The accessible name of the group. */
  "aria-label": string;
  className?: string;
}

export function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
  "aria-label": label,
}: SegmentedControlProps) {
  return (
    <BaseTabs.Root
      value={value}
      defaultValue={defaultValue ?? options[0]?.value}
      onValueChange={(next) => onValueChange?.(String(next))}
    >
      <BaseTabs.List
        aria-label={label}
        className={cx("lafke-segmented", className)}
        data-disabled={disabled ? "" : undefined}
      >
        {options.map((option) => (
          <BaseTabs.Tab
            key={option.value}
            value={option.value}
            disabled={disabled || option.disabled}
            className="lafke-segmented__option"
          >
            {option.label}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className="lafke-segmented__indicator" />
      </BaseTabs.List>
    </BaseTabs.Root>
  );
}

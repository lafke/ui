import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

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
        className={cn(
          "lafke-segmented relative inline-flex max-w-full gap-1 box-border p-1 rounded-md bg-lafke-surface-muted font-lafke-sans",
          className,
        )}
        data-disabled={disabled ? "" : undefined}
      >
        {options.map((option) => (
          <BaseTabs.Tab
            key={option.value}
            value={option.value}
            disabled={disabled || option.disabled}
            className="lafke-segmented__option min-w-0 motion-reduce:transition-none relative z-1 transition-[color] duration-200 ease-in-out h-7 pointer-coarse:h-9 py-0 px-3 border border-solid border-transparent rounded-sm bg-transparent text-lafke-muted font-lafke-sans font-normal text-sm cursor-pointer not-data-active:not-data-disabled:hover:text-lafke-default focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1 data-[active]:text-lafke-primary data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed"
          >
            {typeof option.label === "string" || typeof option.label === "number" ? (
              <span className="lafke-segmented__label block truncate">{option.label}</span>
            ) : (
              <span className="lafke-segmented__label inline-flex items-center gap-1.5">
                {option.label}
              </span>
            )}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className="lafke-segmented__indicator transition-[left,width] duration-300 ease-lafke-sheet motion-reduce:transition-none absolute top-[var(--active-tab-top)] left-[var(--active-tab-left)] w-[var(--active-tab-width)] h-[var(--active-tab-height)] box-border border border-solid border-lafke-line rounded-sm bg-lafke-surface pointer-events-none" />
      </BaseTabs.List>
    </BaseTabs.Root>
  );
}

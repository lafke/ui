import { cn } from "../../utils/cn";
import { popupMotion, previewMotion, popupPositionerClasses } from "../../utils/slots";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ReactElement, ReactNode } from "react";

export interface TooltipProps {
  content: ReactNode;
  /** The element that triggers the tooltip. It must accept a ref and props. */
  children: ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  tone?: "dark" | "light";
  open?: boolean;
  defaultOpen?: boolean;
  /** Keeps the tooltip closed without taking the trigger out and in again. */
  disabled?: boolean;
}

export function Tooltip({
  content,
  children,
  side = "top",
  tone = "dark",
  ...state
}: TooltipProps) {
  return (
    <BaseTooltip.Provider>
      <BaseTooltip.Root {...state}>
        <BaseTooltip.Trigger render={children} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner side={side} sideOffset={8} className={popupPositionerClasses}>
            <BaseTooltip.Popup
              className={cn(
                "lafke-tooltip [--offset:var(--spacing)] relative box-border max-w-[280px] py-1.5 px-3 border border-solid border-(--tip-border) rounded-md bg-(--tip-bg) text-lafke-on-primary font-lafke-sans font-normal",
                "text-sm data-[tone=light]:text-lafke-default [--tip-bg:var(--lafke-inverse)]",
                "[--tip-border:var(--lafke-inverse)] data-[tone=light]:[--tip-bg:var(--lafke-surface)] data-[tone=light]:[--tip-border:var(--lafke-border)]",
                popupMotion,
                previewMotion,
              )}
              data-tone={tone}
            >
              {content}
              <BaseTooltip.Arrow
                className={cn(
                  "lafke-tooltip__arrow block relative w-3 h-1.5 overflow-clip pointer-events-none", // Offset the popup border because Base UI measures the padding box.
                  "data-[side=top]:-ml-px data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180",
                  "data-[side=bottom]:-ml-px data-[side=bottom]:-top-1.5 data-[side=bottom]:rotate-0",
                  "data-[side=left]:-mt-px data-[side=left]:-right-2.25 data-[side=left]:rotate-90",
                  "data-[side=right]:-mt-px data-[side=right]:-left-2.25 data-[side=right]:-rotate-90",
                  "before:block before:absolute before:bottom-0 before:left-1/2 before:box-border before:size-[calc(6px*sqrt(2))] before:border before:border-solid before:border-(--tip-border) before:bg-(--tip-bg) before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45",
                )}
              />
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}

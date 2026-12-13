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
                "lafke-tooltip [--offset:var(--spacing)] relative box-border max-w-[280px] py-1.5 px-3 border border-solid border-(--tip-border) rounded-md bg-(--tip-bg) text-lafke-on-primary font-lafke-sans font-normal text-sm data-[tone=light]:text-lafke-default",
                popupMotion,
                previewMotion,
              )}
              data-tone={tone}
            >
              {content}
              <BaseTooltip.Arrow className="lafke-tooltip__arrow block relative w-3 h-1.5 overflow-clip pointer-events-none" />
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}

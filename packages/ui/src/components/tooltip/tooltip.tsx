import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ReactElement, ReactNode } from "react";
import "./tooltip.css";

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
          <BaseTooltip.Positioner side={side} sideOffset={8} className="lafke-popup-positioner">
            <BaseTooltip.Popup className="lafke-tooltip" data-tone={tone}>
              {content}
              <BaseTooltip.Arrow className="lafke-tooltip__arrow" />
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}

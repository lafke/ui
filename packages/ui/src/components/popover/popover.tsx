import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ReactElement, ReactNode } from "react";
import "./popover.css";

export interface PopoverProps {
  /** The element that opens the popover. It must accept a ref and props. */
  trigger: ReactElement;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Popover({
  trigger,
  title,
  description,
  children,
  side = "bottom",
  ...state
}: PopoverProps) {
  return (
    <BasePopover.Root {...state}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner side={side} sideOffset={8} className="lafke-popup-positioner">
          <BasePopover.Popup className="lafke-popover">
            {title ? (
              <BasePopover.Title className="lafke-popover__title">{title}</BasePopover.Title>
            ) : null}
            {description ? (
              <BasePopover.Description className="lafke-popover__description">
                {description}
              </BasePopover.Description>
            ) : null}
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

export const PopoverClose = BasePopover.Close;

import { popupPositionerClasses, popoverClasses } from "../../utils/slots";
import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ReactElement, ReactNode } from "react";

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
        <BasePopover.Positioner side={side} sideOffset={8} className={popupPositionerClasses}>
          <BasePopover.Popup className={popoverClasses}>
            {title ? (
              <BasePopover.Title className="lafke-popover__title m-0 text-sm font-medium [&+*]:mt-3">
                {title}
              </BasePopover.Title>
            ) : null}
            {description ? (
              <BasePopover.Description className="lafke-popover__description m-0 mt-1 text-lafke-muted text-sm [&+*]:mt-3">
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

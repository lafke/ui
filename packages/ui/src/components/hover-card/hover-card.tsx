import { cn } from "../../utils/cn";
import { popupPositionerClasses, popoverClasses, previewMotion } from "../../utils/slots";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ReactElement, ReactNode } from "react";

export interface HoverCardProps {
  /** The element that reveals the card on hover or focus. Usually a link. */
  trigger: ReactElement;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
}

export function HoverCard({ trigger, children, side = "bottom" }: HoverCardProps) {
  return (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger render={trigger} />
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner side={side} sideOffset={8} className={popupPositionerClasses}>
          <BasePreviewCard.Popup
            className={cn(
              popoverClasses,
              previewMotion,
              "lafke-hover-card w-[360px] duration-200 [--offset:calc(var(--spacing)*1.5)]",
            )}
          >
            {children}
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}

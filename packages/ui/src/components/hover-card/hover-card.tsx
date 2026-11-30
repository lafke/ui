import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ReactElement, ReactNode } from "react";
import "../popover/popover.css";
import "./hover-card.css";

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
        <BasePreviewCard.Positioner side={side} sideOffset={8} className="lafke-popup-positioner">
          <BasePreviewCard.Popup className="lafke-popover lafke-hover-card">
            {children}
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}

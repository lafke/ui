import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import "./drawer.css";

export interface DrawerProps {
  side?: "right" | "left" | "bottom";
  title: ReactNode;
  description?: ReactNode;
  /** Element that opens the drawer. Omit it to control `open` yourself. */
  trigger?: ReactElement;
  children?: ReactNode;
  /** Footer content, usually a Cancel and a confirm Button. */
  actions?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const swipe = { right: "right", left: "left", bottom: "down" } as const;

export function Drawer({
  side = "right",
  title,
  description,
  trigger,
  children,
  actions,
  ...state
}: DrawerProps) {
  return (
    <BaseDrawer.Root swipeDirection={swipe[side]} {...state}>
      {trigger ? <BaseDrawer.Trigger render={trigger} /> : null}
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className="lafke-drawer__backdrop" />
        <BaseDrawer.Viewport className="lafke-drawer__viewport" data-side={side}>
          <BaseDrawer.Popup className="lafke-drawer" data-side={side}>
            {/* Outside Content on purpose: a mouse drag inside Content selects text, while a drag
                on the rest of the popup swipes the drawer. */}
            {side === "bottom" ? (
              <div className="lafke-drawer__grab" aria-hidden="true">
                <span className="lafke-drawer__handle" />
              </div>
            ) : null}
            <BaseDrawer.Content className="lafke-drawer__content">
              <header className="lafke-drawer__header">
                <BaseDrawer.Title className="lafke-drawer__title">{title}</BaseDrawer.Title>
                <BaseDrawer.Close className="lafke-drawer__close" aria-label="Close">
                  <X size={16} aria-hidden="true" />
                </BaseDrawer.Close>
              </header>
              {description ? (
                <BaseDrawer.Description className="lafke-drawer__description">
                  {description}
                </BaseDrawer.Description>
              ) : null}
              <div className="lafke-drawer__body">{children}</div>
              {actions ? <div className="lafke-drawer__actions">{actions}</div> : null}
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}

export const DrawerClose = BaseDrawer.Close;

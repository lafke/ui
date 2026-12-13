import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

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
        <BaseDrawer.Backdrop className="lafke-drawer__backdrop transition-opacity duration-500 ease-lafke-sheet data-starting-style:opacity-0 data-ending-style:opacity-0 fixed inset-0 bg-lafke-backdrop opacity-[calc(1_-_var(--drawer-swipe-progress,0))] data-[swiping]:[transition-duration:0ms]" />
        <BaseDrawer.Viewport
          className="lafke-drawer__viewport fixed inset-0 flex pointer-events-none"
          data-side={side}
        >
          <BaseDrawer.Popup
            className="lafke-drawer box-border flex flex-col overflow-auto max-w-[100vw] border border-solid border-lafke-line bg-lafke-surface text-lafke-default font-lafke-sans pointer-events-auto outline-none shadow-(--lafke-shadow-xl) transition-[translate] duration-500 ease-lafke-sheet data-[swiping]:[transition-duration:0ms]"
            data-side={side}
          >
            {/* Outside Content on purpose: a mouse drag inside Content selects text, while a drag
                on the rest of the popup swipes the drawer. */}
            {side === "bottom" ? (
              <div
                className="lafke-drawer__grab flex flex-none justify-center pt-3 pb-2 px-0 cursor-grab touch-none"
                aria-hidden="true"
              >
                <span className="lafke-drawer__handle w-10 h-1 rounded-xs bg-lafke-line transition-[background-color] duration-150 ease-in-out" />
              </div>
            ) : null}
            <BaseDrawer.Content className="lafke-drawer__content flex flex-1 flex-col p-6">
              <header className="lafke-drawer__header flex items-center justify-between">
                <BaseDrawer.Title className="lafke-drawer__title m-0 text-xl font-medium">
                  {title}
                </BaseDrawer.Title>
                <BaseDrawer.Close
                  className="lafke-drawer__close inline-flex p-1 border-0 rounded-sm bg-transparent text-lafke-brand-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus"
                  aria-label="Close"
                >
                  <X size={16} aria-hidden="true" />
                </BaseDrawer.Close>
              </header>
              {description ? (
                <BaseDrawer.Description className="lafke-drawer__description m-0 mt-2 pb-4 border-0 border-b border-solid border-b-lafke-line text-lafke-muted text-sm">
                  {description}
                </BaseDrawer.Description>
              ) : null}
              <div className="lafke-drawer__body flex-1 pt-4">{children}</div>
              {actions ? (
                <div className="lafke-drawer__actions flex justify-end gap-3 pt-6">{actions}</div>
              ) : null}
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}

export const DrawerClose = BaseDrawer.Close;

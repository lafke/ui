import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { cn } from "../../utils/cn";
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

// Extend the sheet past its edge so dragging it inward never exposes a gap.
const edge = "w-[calc(420px+var(--bleed))] max-w-[calc(100vw+var(--bleed))] h-full";
const sides = {
  right: {
    viewport: "justify-end",
    popup: cn(edge, "-mr-(--bleed) [--exit:calc(100%-var(--bleed)+var(--spacing)*0.5)_0]"),
    content: "pr-[calc(var(--spacing)*6+var(--bleed))]",
  },
  left: {
    viewport: "",
    popup: cn(edge, "-ml-(--bleed) [--exit:calc(-100%+var(--bleed)-var(--spacing)*0.5)_0]"),
    content: "pl-[calc(var(--spacing)*6+var(--bleed))]",
  },
  bottom: {
    viewport: "items-end justify-center",
    popup:
      "w-[min(520px,100vw)] max-h-[calc(80vh+var(--bleed))] -mb-(--bleed) rounded-t-md [--exit:0_calc(100%-var(--bleed)+var(--spacing)*0.5)]",
    content: "pt-2 pb-[calc(var(--spacing)*6+var(--bleed))]",
  },
} satisfies Record<
  NonNullable<DrawerProps["side"]>,
  { viewport: string; popup: string; content: string }
>;
const timing =
  "duration-500 ease-lafke-sheet data-swiping:duration-0 motion-safe:data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--lafke-duration-500))] motion-reduce:duration-[1ms]";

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
        <BaseDrawer.Backdrop
          className={cn(
            "lafke-drawer__backdrop transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0 fixed inset-0 bg-lafke-backdrop opacity-[calc(1_-_var(--drawer-swipe-progress,0))]",
            timing,
          )}
        />
        <BaseDrawer.Viewport
          className={cn(
            "lafke-drawer__viewport fixed inset-0 flex pointer-events-none",
            sides[side].viewport,
          )}
          data-side={side}
        >
          <BaseDrawer.Popup
            className={cn(
              "lafke-drawer box-border flex flex-col overflow-auto max-w-[100vw] border border-solid border-lafke-line bg-lafke-surface text-lafke-default font-lafke-sans pointer-events-auto outline-none shadow-(--lafke-shadow-xl) transition-[translate]",
              timing,
              sides[side].popup,
              // While swiping, Base UI also writes the movement to an inline transform. On top of
              // translate that moves the sheet twice as far, and it jumps back on release.
              "transform-none!",
              "data-swiping:select-none",
              "[--bleed:3rem] [translate:var(--drawer-swipe-movement-x,0px)_var(--drawer-swipe-movement-y,0px)] will-change-[translate] data-starting-style:[translate:var(--exit)] data-ending-style:[translate:var(--exit)]",
            )}
            data-side={side}
          >
            {/* Outside Content on purpose: a mouse drag inside Content selects text, while a drag
                on the rest of the popup swipes the drawer. */}
            {side === "bottom" ? (
              <div
                // Unselectable, so that a drag from here does not select the text it crosses.
                className="lafke-drawer__grab flex flex-none justify-center pt-3 pb-2 px-0 cursor-grab select-none touch-none group/grab active:cursor-grabbing"
                aria-hidden="true"
              >
                <span className="lafke-drawer__handle w-10 h-1 rounded-xs bg-lafke-line transition-[background-color] duration-150 ease-in-out group-hover/grab:bg-lafke-disabled" />
              </div>
            ) : null}
            <BaseDrawer.Content
              className={cn("lafke-drawer__content flex flex-1 flex-col p-6", sides[side].content)}
            >
              <header className="lafke-drawer__header flex items-center justify-between">
                <BaseDrawer.Title className="lafke-drawer__title m-0 text-lg font-semibold tracking-tight">
                  {title}
                </BaseDrawer.Title>
                <BaseDrawer.Close
                  className="lafke-drawer__close inline-flex p-1 border-0 rounded-sm bg-transparent text-lafke-default cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus"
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

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";

const panelsPanelClasses = "lafke-panels__panel flex items-center justify-center min-w-0 min-h-0";

export interface ResizablePanelsProps {
  orientation?: "horizontal" | "vertical";
  first: ReactNode;
  second: ReactNode;
  /** Initial size of the first panel, in percent. */
  defaultSize?: number;
  /** Smallest size of either panel, in percent. */
  minSize?: number;
  className?: string;
}

/** Two panels with a draggable divider. Arrow, Home and End resize it; a double click resets. */
export function ResizablePanels({
  orientation = "horizontal",
  first,
  second,
  defaultSize = 30,
  minSize = 10,
  className,
}: ResizablePanelsProps) {
  const [size, setSize] = useState(defaultSize);
  const root = useRef<HTMLDivElement>(null);
  const horizontal = orientation === "horizontal";
  const clamp = (value: number) => Math.min(100 - minSize, Math.max(minSize, value));

  function onPointerMove(event: PointerEvent) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId) || !root.current) return;
    const rect = root.current.getBoundingClientRect();
    const ratio = horizontal
      ? (event.clientX - rect.left) / rect.width
      : (event.clientY - rect.top) / rect.height;
    setSize(clamp(ratio * 100));
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    // Otherwise the drag selects the text on both sides. It also stops the focus, so give it.
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setSize(clamp(event.key === "Home" ? 0 : 100));
      return;
    }
    const keys = horizontal ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
    const index = keys.indexOf(event.key);
    if (index === -1) return;
    event.preventDefault();
    setSize((value) => clamp(value + (index === 0 ? -5 : 5)));
  }

  return (
    <div
      ref={root}
      className={cn(
        "lafke-panels flex overflow-hidden box-border h-[200px] border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal text-sm data-[orientation=vertical]:flex-col",
        className,
      )}
      data-orientation={orientation}
    >
      <div
        className={cn(panelsPanelClasses, "lafke-panels__panel--first flex-none bg-lafke-canvas")}
        style={{ flexBasis: `${size}%` }}
      >
        {first}
      </div>
      <div
        role="separator"
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(size)}
        aria-valuemin={minSize}
        aria-valuemax={100 - minSize}
        tabIndex={0}
        className="lafke-panels__handle relative flex flex-none items-center justify-center bg-lafke-line touch-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus aria-[orientation=vertical]:w-0.5 aria-[orientation=vertical]:cursor-col-resize aria-[orientation=horizontal]:h-0.5 aria-[orientation=horizontal]:cursor-row-resize"
        onPointerDown={onPointerDown}
        onDoubleClick={() => setSize(defaultSize)}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
      >
        <span
          className={cn(
            "lafke-panels__grip rounded-xs bg-lafke-disabled",
            horizontal ? "w-1 h-5" : "w-5 h-1",
          )}
        />
      </div>
      <div className={cn(panelsPanelClasses, "lafke-panels__panel--second flex-1")}>{second}</div>
    </div>
  );
}

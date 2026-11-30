import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./resizable-panels.css";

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

/** Two panels with a draggable divider. Arrow keys resize it too. */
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
  function onKeyDown(event: KeyboardEvent) {
    const keys = horizontal ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
    const index = keys.indexOf(event.key);
    if (index === -1) return;
    event.preventDefault();
    setSize((value) => clamp(value + (index === 0 ? -5 : 5)));
  }

  return (
    <div ref={root} className={cx("lafke-panels", className)} data-orientation={orientation}>
      <div
        className="lafke-panels__panel lafke-panels__panel--first"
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
        className="lafke-panels__handle"
        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
      >
        <span />
      </div>
      <div className="lafke-panels__panel lafke-panels__panel--second">{second}</div>
    </div>
  );
}

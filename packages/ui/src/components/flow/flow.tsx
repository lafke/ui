import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../utils/cn";
import { measureConnectors, type Connector } from "./connectors";

export interface FlowListProps {
  children?: ReactNode;
  className?: string;
}
export interface FlowProps extends FlowListProps {
  orientation?: "horizontal" | "vertical";
  align?: "start" | "center";
  canvas?: boolean;
  padding?: { x?: number; y?: number };
  onOverflowChange?: (overflow: { x: boolean; y: boolean }) => void;
  "aria-label"?: string;
}
export interface FlowNodeProps extends FlowListProps {
  id?: string;
  disabled?: boolean;
  render?: ReactElement;
}
export interface FlowParallelProps extends FlowListProps {
  align?: "start" | "end";
}
export interface FlowAnchorProps extends FlowListProps {
  type?: "start" | "end" | "both";
}

const Direction = createContext(false);
const row = "flex w-max items-center gap-10";
function List({ children, className }: FlowListProps) {
  const vertical = useContext(Direction);
  return (
    <div
      role="group"
      aria-label="Sequence"
      data-flow="list"
      className={cn("lafke-flow__list", row, vertical && "flex-col", className)}
    >
      {children}
    </div>
  );
}

function Parallel({ children, align = "start", className }: FlowParallelProps) {
  const vertical = useContext(Direction);
  return (
    <div
      role="group"
      aria-label="Parallel branches"
      data-flow="parallel"
      data-align={align}
      className={cn(
        "lafke-flow__parallel flex gap-4 items-start data-[align=end]:items-end",
        vertical ? "py-4" : "flex-col px-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Node({ id, disabled, render, children, className }: FlowNodeProps) {
  const generated = useId();
  return (
    <div
      data-flow="node"
      data-node-id={id ?? generated}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "lafke-flow__node relative flex-none data-disabled:opacity-50",
        !render &&
          "inline-flex items-center gap-2 box-border min-h-10 px-4 py-2 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default text-sm font-medium",
        className,
      )}
    >
      {render ?? children}
    </div>
  );
}

function Anchor({ type = "both", children, className }: FlowAnchorProps) {
  return (
    <span data-flow-anchor={type} className={cn("lafke-flow__anchor inline-flex", className)}>
      {children}
    </span>
  );
}

function Diagram({
  orientation = "horizontal",
  align = "center",
  canvas = true,
  padding,
  children,
  className,
  onOverflowChange,
  "aria-label": label = "Workflow",
}: FlowProps) {
  const vertical = orientation === "vertical";
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [paths, setPaths] = useState<Connector[]>([]);
  const [overflow, setOverflow] = useState({ x: false, y: false });
  const callback = useRef(onOverflowChange);
  callback.current = onOverflowChange;

  useLayoutEffect(() => {
    const outer = viewport.current!;
    const inner = content.current!;
    let last = "";
    function measure() {
      setPaths(measureConnectors(inner, vertical));
      const x = outer.scrollWidth > outer.clientWidth;
      const y = outer.scrollHeight > outer.clientHeight;
      const key = String(x) + String(y);
      if (last !== key) {
        last = key;
        setOverflow({ x, y });
        callback.current?.({ x, y });
      }
    }
    const observer = new ResizeObserver(measure);
    function observe() {
      observer.disconnect();
      observer.observe(outer);
      observer.observe(inner);
      observer.observe(inner.parentElement!);
      inner
        .querySelectorAll("[data-flow],[data-flow-anchor]")
        .forEach((el) => observer.observe(el));
      measure();
    }
    observe();
    const changes = new MutationObserver(observe);
    changes.observe(inner, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-disabled", "data-align", "data-flow-anchor", "class", "style"],
    });
    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, [vertical, padding?.x, padding?.y, canvas]);

  const pannable = canvas && (overflow.x || overflow.y);
  return (
    <Direction.Provider value={vertical}>
      <div
        ref={viewport}
        role="region"
        aria-label={label}
        tabIndex={pannable ? 0 : undefined}
        data-orientation={orientation}
        className={cn(
          "lafke-flow box-border font-lafke-sans focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2",
          canvas && "overflow-auto max-w-full",
          pannable && "cursor-grab active:cursor-grabbing",
          className,
        )}
        onPointerDown={(event) => {
          if (
            !pannable ||
            event.pointerType !== "mouse" ||
            event.button !== 0 ||
            (event.target as Element).closest("[data-flow=node]")
          )
            return;
          const el = event.currentTarget;
          el.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX + el.scrollLeft, y: event.clientY + el.scrollTop };
          event.preventDefault();
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          event.currentTarget.scrollLeft = drag.current.x - event.clientX;
          event.currentTarget.scrollTop = drag.current.y - event.clientY;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <div
          className={cn(
            "lafke-flow__canvas relative w-max box-border",
            canvas && "p-4",
            align === "center" && "mx-auto",
          )}
          style={{ paddingInline: padding?.x, paddingBlock: padding?.y }}
        >
          <div className="lafke-flow__diagram relative">
            <svg
              aria-hidden="true"
              className="lafke-flow__lines pointer-events-none absolute inset-0 size-full overflow-visible text-lafke-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              {paths.map(({ d, disabled }, i) => (
                <path
                  key={i}
                  d={d}
                  className={disabled ? "lafke-flow__line text-lafke-disabled" : "lafke-flow__line"}
                />
              ))}
            </svg>
            <div
              ref={content}
              data-flow="list"
              className={cn(
                "lafke-flow__sequence relative",
                row,
                vertical && "flex-col",
                align === "start" && "items-start",
              )}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </Direction.Provider>
  );
}

export const Flow = Object.assign(Diagram, { Node, Parallel, List, Anchor });

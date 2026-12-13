import { skeletonClasses } from "../../utils/slots";
import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** One bar, or a preset: three lines of text, a card, or table rows. */
  type?: "line" | "text" | "card" | "table";
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}

const groupTypes = {
  text: "lafke-skeleton-group--text",
  card: "lafke-skeleton-group--card",
  table: "lafke-skeleton-group--table gap-0",
} as const;
const textWidths = ["100%", "85%", "60%"];

export function Skeleton({
  type = "line",
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  const shared = { className: cn(skeletonClasses, className), "aria-hidden": true } as const;
  if (type === "line") {
    return <div {...shared} style={{ width, height, ...style }} {...props} />;
  }
  return (
    <div
      className={cn("lafke-skeleton-group flex flex-col gap-3", groupTypes[type], className)}
      aria-busy="true"
      style={style}
      {...props}
    >
      {type === "text" &&
        textWidths.map((w) => <div key={w} className={skeletonClasses} style={{ width: w }} />)}
      {type === "card" && (
        <>
          <div
            className={cn(
              skeletonClasses,
              "lafke-skeleton--block h-[80px] rounded-md bg-lafke-brand-50",
            )}
          />
          <div className={skeletonClasses} style={{ width: "66%" }} />
          <div className={skeletonClasses} style={{ width: "88%" }} />
        </>
      )}
      {type === "table" &&
        [0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="lafke-skeleton-row flex justify-between gap-6 py-3 px-0 border-0 border-b border-solid border-b-lafke-line"
          >
            <div className={cn(skeletonClasses, "flex-1")} style={{ width: "60%" }} />
            <div className={skeletonClasses} style={{ width: "30%" }} />
          </div>
        ))}
    </div>
  );
}

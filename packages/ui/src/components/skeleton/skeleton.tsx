import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./skeleton.css";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** One bar, or a preset: three lines of text, a card, or table rows. */
  type?: "line" | "text" | "card" | "table";
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}

const textWidths = ["100%", "85%", "60%"];

export function Skeleton({
  type = "line",
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  const shared = { className: cx("lafke-skeleton", className), "aria-hidden": true } as const;
  if (type === "line") {
    return <div {...shared} style={{ width, height, ...style }} {...props} />;
  }
  return (
    <div
      className={`lafke-skeleton-group lafke-skeleton-group--${type}`}
      aria-busy="true"
      style={style}
      {...props}
    >
      {type === "text" &&
        textWidths.map((w) => <div key={w} className="lafke-skeleton" style={{ width: w }} />)}
      {type === "card" && (
        <>
          <div className="lafke-skeleton lafke-skeleton--block" />
          <div className="lafke-skeleton" style={{ width: "66%" }} />
          <div className="lafke-skeleton" style={{ width: "88%" }} />
        </>
      )}
      {type === "table" &&
        [0, 1, 2, 3].map((row) => (
          <div key={row} className="lafke-skeleton-row">
            <div className="lafke-skeleton" style={{ width: "60%" }} />
            <div className="lafke-skeleton" style={{ width: "30%" }} />
          </div>
        ))}
    </div>
  );
}

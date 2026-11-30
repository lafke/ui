import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./timeline.css";

export interface TimelineItem {
  title: ReactNode;
  time?: ReactNode;
  status?: "complete" | "current" | "error" | "pending";
}

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol className={cx("lafke-timeline", className)}>
      {items.map((item, index) => {
        const status = item.status ?? "complete";
        return (
          <li key={index} className="lafke-timeline__item" data-status={status}>
            <span className="lafke-timeline__marker" aria-hidden="true">
              {status === "complete" ? <Check size={12} strokeWidth={3} /> : null}
              {status === "error" ? "!" : null}
            </span>
            <div>
              <p className="lafke-timeline__title">{item.title}</p>
              {item.time ? <p className="lafke-timeline__time">{item.time}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

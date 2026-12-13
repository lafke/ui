import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

const markerClasses = cn(
  "lafke-timeline__marker inline-flex flex-none items-center justify-center box-border size-5 mt-px border-2 border-solid border-lafke-primary rounded-full bg-lafke-primary text-lafke-on-primary text-xs",
  "leading-[normal] font-semibold group-data-[status=current]/event:bg-lafke-surface",
  "group-data-[status=pending]/event:bg-lafke-surface group-data-[status=pending]/event:border-lafke-line",
  "group-data-[status=error]/event:border-lafke-danger group-data-[status=error]/event:bg-lafke-danger",
);

export interface TimelineItem {
  title: ReactNode;
  time?: ReactNode;
  status?: "complete" | "current" | "error" | "pending";
}

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol
      className={cn(
        "lafke-timeline m-0 p-0 list-none text-lafke-default font-lafke-sans",
        className,
      )}
    >
      {items.map((item, index) => {
        const status = item.status ?? "complete";
        return (
          <li
            key={index}
            className="lafke-timeline__item relative flex gap-4 pb-6 last:pb-0 group/event not-last:before:absolute not-last:before:top-5.5 not-last:before:bottom-0.5 not-last:before:left-2.25 not-last:before:w-0.5 not-last:before:bg-lafke-line data-[status=complete]:not-last:before:bg-lafke-primary"
            data-status={status}
          >
            <span className={markerClasses} aria-hidden="true">
              {status === "complete" ? <Check size={12} strokeWidth={3} /> : null}
              {status === "error" ? "!" : null}
            </span>
            <div>
              <p className="lafke-timeline__title m-0 text-sm font-medium">{item.title}</p>
              {item.time ? (
                <p className="lafke-timeline__time m-0 mt-1 text-lafke-muted text-xs">
                  {item.time}
                </p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

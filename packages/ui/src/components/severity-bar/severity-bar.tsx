import type { Severity } from "../severity-badge";
import { cn } from "../../utils/cn";

const levels = ["critical", "high", "moderate", "low", "unreviewed"] as const;
const colors = {
  critical: "bg-lafke-danger-hover",
  high: "bg-lafke-danger",
  moderate: "bg-lafke-warning-solid",
  low: "bg-lafke-info",
  unreviewed: "bg-lafke-disabled",
} satisfies Record<Severity, string>;
export interface SeverityBarProps {
  counts: Partial<Record<Severity, number>>;
  label?: string;
  showLegend?: boolean;
  className?: string;
}
export function SeverityBar({
  counts,
  label = "Findings",
  showLegend = true,
  className,
}: SeverityBarProps) {
  const entries = levels
    .map((severity) => {
      const count = counts[severity] ?? 0;
      return {
        severity,
        count: Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0,
        title: severity.charAt(0).toUpperCase() + severity.slice(1),
      };
    })
    .filter((entry) => entry.count > 0);
  const summary = entries.map((e) => e.title + " " + e.count).join(", ") || "0";
  return (
    <div className={cn("lafke-severity-bar font-lafke-sans text-xs text-lafke-default", className)}>
      <div
        role="img"
        aria-label={label + ": " + summary}
        className="lafke-severity-bar__track flex h-2 overflow-hidden rounded-full bg-lafke-surface-muted"
      >
        {entries.map(({ severity, count }) => (
          <span
            key={severity}
            data-severity={severity}
            className={cn("lafke-severity-bar__segment basis-0", colors[severity])}
            style={{ flexGrow: count }}
          />
        ))}
      </div>
      {showLegend && (
        <div
          aria-hidden="true"
          className="lafke-severity-bar__legend mt-3 flex flex-wrap gap-x-4 gap-y-2"
        >
          {entries.length ? (
            entries.map(({ severity, title, count }) => (
              <span
                key={severity}
                className="lafke-severity-bar__item inline-flex items-center gap-1.5"
              >
                <span
                  className={cn("lafke-severity-bar__dot size-2 rounded-full", colors[severity])}
                />
                {title}{" "}
                <strong className="lafke-severity-bar__count font-semibold proportional-nums">
                  {count}
                </strong>
              </span>
            ))
          ) : (
            <span>0 {label}</span>
          )}
        </div>
      )}
    </div>
  );
}

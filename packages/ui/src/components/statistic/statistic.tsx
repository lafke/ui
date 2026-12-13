import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface StatisticProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  label: ReactNode;
  value: ReactNode;
  trend?: "up" | "down" | "neutral";
  /** The change, such as "12%". */
  change?: ReactNode;
  caption?: ReactNode;
}

const trends = {
  up: "text-lafke-success",
  down: "text-lafke-danger",
  neutral: "text-lafke-default",
} satisfies Record<NonNullable<StatisticProps["trend"]>, string>;
const icons = { up: ArrowUp, down: ArrowDown, neutral: Minus };

export function Statistic({
  label,
  value,
  trend = "neutral",
  change,
  caption,
  className,
  ...props
}: StatisticProps) {
  const Icon = icons[trend];
  return (
    <div
      className={cn(
        "lafke-stat box-border p-6 rounded-lg bg-lafke-brand-50 text-lafke-default font-lafke-sans",
        className,
      )}
      data-trend={trend}
      {...props}
    >
      <p className="lafke-stat__label m-0 text-lafke-muted text-xs">{label}</p>
      <div className="lafke-stat__row flex items-center justify-between gap-4 mt-3">
        <p className="lafke-stat__value m-0 text-3xl font-medium">{value}</p>
        {change ? (
          <p
            className={cn(
              "lafke-stat__change inline-flex items-center gap-1 m-0 text-xs",
              trends[trend],
            )}
          >
            <Icon size={14} aria-hidden="true" />
            <span className="lafke-stat__sr absolute size-px overflow-hidden [clip-path:inset(50%)]">
              {trend === "up" ? "Up " : trend === "down" ? "Down " : ""}
            </span>
            {change}
          </p>
        ) : null}
      </div>
      {caption ? (
        <p className="lafke-stat__caption m-0 mt-3 text-lafke-muted text-xs">{caption}</p>
      ) : null}
    </div>
  );
}

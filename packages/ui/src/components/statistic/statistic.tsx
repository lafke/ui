import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./statistic.css";

export interface StatisticProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  label: ReactNode;
  value: ReactNode;
  trend?: "up" | "down" | "neutral";
  /** The change, such as "12%". */
  change?: ReactNode;
  caption?: ReactNode;
}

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
    <div className={cx("lafke-stat", className)} data-trend={trend} {...props}>
      <p className="lafke-stat__label">{label}</p>
      <div className="lafke-stat__row">
        <p className="lafke-stat__value">{value}</p>
        {change ? (
          <p className="lafke-stat__change">
            <Icon size={14} aria-hidden="true" />
            <span className="lafke-stat__sr">
              {trend === "up" ? "Up " : trend === "down" ? "Down " : ""}
            </span>
            {change}
          </p>
        ) : null}
      </div>
      {caption ? <p className="lafke-stat__caption">{caption}</p> : null}
    </div>
  );
}

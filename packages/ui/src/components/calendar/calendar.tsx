import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cx } from "../../utils/cx";
import "./calendar.css";

export type CalendarValue = Date | { from: Date; to?: Date } | null;

export interface CalendarProps {
  mode?: "single" | "range" | "none";
  /** A Date in single mode, a `{ from, to }` range in range mode. */
  value?: CalendarValue;
  defaultValue?: CalendarValue;
  onValueChange?: (value: CalendarValue) => void;
  /** Month shown first. Defaults to the selected date, or today. */
  defaultMonth?: Date;
  locale?: string;
  className?: string;
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** Month grid that starts on Monday. */
export function Calendar({
  mode = "single",
  value,
  defaultValue = null,
  onValueChange,
  defaultMonth,
  locale = "en-US",
  className,
}: CalendarProps) {
  const [inner, setInner] = useState<CalendarValue>(defaultValue);
  const selected = value === undefined ? inner : value;
  const first = selected instanceof Date ? selected : selected?.from;
  const [month, setMonth] = useState(() => startOfDay(defaultMonth ?? first ?? new Date()));

  const year = month.getFullYear();
  const index = month.getMonth();
  const offset = (new Date(year, index, 1).getDay() + 6) % 7;
  const length = new Date(year, index + 1, 0).getDate();
  const cells = Array.from({ length: offset + length }, (_, i) =>
    i < offset ? null : new Date(year, index, i - offset + 1),
  );
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" })
      .format(new Date(2024, 0, 1 + i))
      .slice(0, 2),
  );

  function commit(next: CalendarValue) {
    setInner(next);
    onValueChange?.(next);
  }
  function pick(date: Date) {
    if (mode === "none") return;
    if (mode === "single") return commit(date);
    const range = selected && !(selected instanceof Date) ? selected : null;
    if (!range || range.to) return commit({ from: date });
    commit(date < range.from ? { from: date, to: range.from } : { from: range.from, to: date });
  }
  function state(date: Date): "start" | "end" | "single" | "between" | undefined {
    if (!selected) return undefined;
    if (selected instanceof Date) return sameDay(selected, date) ? "single" : undefined;
    if (sameDay(selected.from, date)) return selected.to ? "start" : "single";
    if (selected.to && sameDay(selected.to, date)) return "end";
    if (selected.to && date > selected.from && date < selected.to) return "between";
    return undefined;
  }
  function shift(delta: number) {
    setMonth(new Date(year, index + delta, 1));
  }

  return (
    <div className={cx("lafke-calendar", className)}>
      <div className="lafke-calendar__header">
        <span className="lafke-calendar__title" aria-live="polite">
          {new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month)}
        </span>
        <div className="lafke-calendar__nav">
          <button type="button" aria-label="Previous month" onClick={() => shift(-1)}>
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next month" onClick={() => shift(1)}>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="lafke-calendar__grid" role="grid" aria-label="Calendar">
        {weekdays.map((name, i) => (
          <span key={i} className="lafke-calendar__weekday" role="columnheader">
            {name}
          </span>
        ))}
        {cells.map((date, i) =>
          date ? (
            <button
              key={i}
              type="button"
              role="gridcell"
              className="lafke-calendar__day"
              data-state={state(date)}
              data-today={sameDay(date, new Date()) ? "" : undefined}
              aria-selected={state(date) ? true : undefined}
              aria-label={new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(date)}
              onClick={() => pick(date)}
            >
              {date.getDate()}
            </button>
          ) : (
            <span key={i} />
          ),
        )}
      </div>
      <div className="lafke-calendar__footer">
        <button
          type="button"
          onClick={() => {
            const today = startOfDay(new Date());
            setMonth(today);
            if (mode === "single") commit(today);
          }}
        >
          Today
        </button>
        <button type="button" onClick={() => commit(null)}>
          Clear
        </button>
      </div>
    </div>
  );
}

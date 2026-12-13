import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "../../utils/cn";

const dayClasses = cn(
  "lafke-calendar__day group/day relative isolate aspect-square w-full min-w-0 tabular-nums p-0 border-0 rounded-md bg-transparent text-lafke-default font-lafke-sans font-normal text-sm cursor-pointer",
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2",
  "data-[today]:font-semibold data-[today]:text-lafke-primary",
);

// Connects adjacent dates, stopping at each week boundary. It stays behind the focus ring.
const rangeClasses =
  "before:absolute before:inset-y-0.5 before:-z-10 before:bg-lafke-surface-selected";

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

const calendarButton =
  "lafke-calendar__action inline-flex items-center justify-center border-0 rounded-sm bg-transparent [font-family:inherit] font-normal cursor-pointer hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1";
const navButton = cn(
  calendarButton,
  "size-7 pointer-coarse:size-10 p-0 text-lafke-default [font-size:inherit]",
);
const footerButton = cn(
  calendarButton,
  "h-7 pointer-coarse:h-10 px-2 py-0 text-lafke-primary text-xs",
);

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
    if (sameDay(selected.from, date))
      return selected.to && !sameDay(selected.to, date) ? "start" : "single";
    if (selected.to && sameDay(selected.to, date)) return "end";
    if (selected.to && date > selected.from && date < selected.to) return "between";
    return undefined;
  }
  function shift(delta: number) {
    setMonth(new Date(year, index + delta, 1));
  }

  return (
    <div
      className={cn(
        "lafke-calendar box-border w-70 pointer-coarse:w-84 max-w-full p-3 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans",
        className,
      )}
    >
      <div className="lafke-calendar__header flex items-center justify-between mb-2">
        <span className="lafke-calendar__title ps-1 text-base font-semibold" aria-live="polite">
          {new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month)}
        </span>
        <div className="lafke-calendar__nav flex gap-1">
          <button
            className={navButton}
            type="button"
            aria-label="Previous month"
            onClick={() => shift(-1)}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            className={navButton}
            type="button"
            aria-label="Next month"
            onClick={() => shift(1)}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        className="lafke-calendar__grid grid grid-cols-7 gap-y-0.5"
        role="grid"
        aria-label="Calendar"
      >
        {weekdays.map((name, i) => (
          <span
            key={i}
            className="lafke-calendar__weekday py-1.5 text-lafke-muted text-xs text-center"
            role="columnheader"
          >
            {name}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={i} />;
          const selection = state(date);
          const firstInRow = i % 7 === 0 || i === offset;
          const lastInRow = i % 7 === 6 || i === cells.length - 1;
          return (
            <button
              key={i}
              type="button"
              role="gridcell"
              className={cn(
                dayClasses,
                selection === "between" && [
                  rangeClasses,
                  "before:inset-x-0",
                  firstInRow && "before:rounded-s-md",
                  lastInRow && "before:rounded-e-md",
                ],
                selection === "start" &&
                  !lastInRow && [rangeClasses, "before:start-1/2 before:end-0"],
                selection === "end" &&
                  !firstInRow && [rangeClasses, "before:start-0 before:end-1/2"],
              )}
              data-state={selection}
              data-today={sameDay(date, new Date()) ? "" : undefined}
              aria-selected={selection ? true : undefined}
              aria-label={new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(date)}
              onClick={() => pick(date)}
            >
              <span
                className={cn(
                  "lafke-calendar__number absolute inset-0.5 grid place-items-center rounded-md",
                  !selection && "group-hover/day:bg-lafke-surface-hover",
                  selection &&
                    selection !== "between" &&
                    "bg-lafke-primary text-lafke-on-primary font-medium",
                )}
              >
                {date.getDate()}
              </span>
            </button>
          );
        })}
      </div>
      <div className="lafke-calendar__footer flex justify-between mt-2 pt-2 border-0 border-t border-solid border-t-lafke-line">
        <button
          className={footerButton}
          type="button"
          onClick={() => {
            const today = startOfDay(new Date());
            setMonth(today);
            if (mode === "single") commit(today);
          }}
        >
          Today
        </button>
        <button className={footerButton} type="button" onClick={() => commit(null)}>
          Clear
        </button>
      </div>
    </div>
  );
}

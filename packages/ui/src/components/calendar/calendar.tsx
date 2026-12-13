import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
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

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
/** Keeps the day of the month, or takes the last one when the target month is shorter. */
function addMonths(date: Date, months: number): Date {
  const last = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), last));
}
function initialCursor(month: Date | undefined, selected: Date | undefined): Date {
  const today = startOfDay(new Date());
  if (!month) return startOfDay(selected ?? today);
  const inMonth = (date: Date) =>
    date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
  return startOfDay(
    [selected, today].find((date) => date && inMonth(date)) ??
      new Date(month.getFullYear(), month.getMonth(), 1),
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

/**
 * Month grid that starts on Monday. One day is in the tab order: arrows move by day and week,
 * Home and End go to the ends of the week, Page Up and Page Down change the month, and Shift
 * with them changes the year.
 */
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
  // The one day that Tab reaches. Its month is the month on screen.
  const [cursor, setCursor] = useState(() => initialCursor(defaultMonth, first));
  const gridRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const helpId = useId();

  // A value set from outside, such as by a preset, brings its month into view.
  const day = first ? startOfDay(first).getTime() : undefined;
  const [followed, setFollowed] = useState(day);
  if (day !== followed) {
    setFollowed(day);
    if (day !== undefined) setCursor(new Date(day));
  }

  const year = cursor.getFullYear();
  const index = cursor.getMonth();
  const offset = (new Date(year, index, 1).getDay() + 6) % 7;
  const length = new Date(year, index + 1, 0).getDate();
  const weeks = Array.from({ length: Math.ceil((offset + length) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, column) => {
      const day = week * 7 + column - offset + 1;
      return day < 1 || day > length ? null : new Date(year, index, day);
    }),
  );
  const weekdays = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(2024, 0, 1 + i);
    const format = (weekday: "short" | "long") =>
      new Intl.DateTimeFormat(locale, { weekday }).format(day);
    return { short: format("short").slice(0, 2), long: format("long") };
  });

  function commit(next: CalendarValue) {
    setInner(next);
    onValueChange?.(next);
  }
  function pick(date: Date) {
    setCursor(date);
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
    setCursor(addMonths(cursor, delta));
  }
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, date: Date) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const weekday = (date.getDay() + 6) % 7;
    const months = event.shiftKey ? 12 : 1;
    let next: Date;
    if (event.key === "ArrowLeft") next = addDays(date, -forward);
    else if (event.key === "ArrowRight") next = addDays(date, forward);
    else if (event.key === "ArrowUp") next = addDays(date, -7);
    else if (event.key === "ArrowDown") next = addDays(date, 7);
    else if (event.key === "Home") next = addDays(date, -weekday);
    else if (event.key === "End") next = addDays(date, 6 - weekday);
    else if (event.key === "PageUp") next = addMonths(date, -months);
    else if (event.key === "PageDown") next = addMonths(date, months);
    else return;
    event.preventDefault();
    // Render the target month before moving focus to the day.
    flushSync(() => setCursor(next));
    gridRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }

  return (
    <div
      className={cn(
        "lafke-calendar box-border w-70 pointer-coarse:w-84 max-w-full p-3 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans",
        className,
      )}
    >
      <div className="lafke-calendar__header flex items-center justify-between mb-2">
        <span
          id={titleId}
          className="lafke-calendar__title ps-1 text-base font-semibold"
          aria-live="polite"
        >
          {new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(cursor)}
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
      <span id={helpId} className="lafke-calendar__help sr-only">
        Use the arrow keys to move between dates, Home and End for the start and end of the week,
        and Page Up and Page Down to change the month. Hold Shift to change the year.
      </span>
      <div
        ref={gridRef}
        className="lafke-calendar__grid flex flex-col gap-y-0.5"
        role="grid"
        aria-labelledby={titleId}
        aria-describedby={helpId}
        aria-multiselectable={mode === "range" || undefined}
        aria-readonly={mode === "none" || undefined}
      >
        <div className="lafke-calendar__row grid grid-cols-7" role="row">
          {weekdays.map((name, i) => (
            <span
              key={i}
              className="lafke-calendar__weekday py-1.5 text-lafke-muted text-xs text-center"
              role="columnheader"
              aria-label={name.long}
            >
              {name.short}
            </span>
          ))}
        </div>
        {weeks.map((week, row) => (
          <div key={row} className="lafke-calendar__row grid grid-cols-7" role="row">
            {week.map((date, column) => {
              if (!date) return <span key={column} role="gridcell" />;
              const selection = state(date);
              const firstInRow = column === 0 || date.getDate() === 1;
              const lastInRow = column === 6 || date.getDate() === length;
              const name = new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(date);
              const edge =
                mode === "range" && (selection === "start" || selection === "end")
                  ? `, ${selection} of range`
                  : "";
              const today = sameDay(date, new Date());
              return (
                <button
                  key={column}
                  type="button"
                  role="gridcell"
                  tabIndex={sameDay(date, cursor) ? 0 : -1}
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
                  data-today={today ? "" : undefined}
                  aria-current={today ? "date" : undefined}
                  aria-selected={selection ? true : undefined}
                  aria-label={name + edge}
                  onClick={() => pick(date)}
                  onFocus={() => setCursor(date)}
                  onKeyDown={(event) => handleKeyDown(event, date)}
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
        ))}
      </div>
      <div className="lafke-calendar__footer flex justify-between mt-2 pt-2 border-0 border-t border-solid border-t-lafke-line">
        <button
          className={footerButton}
          type="button"
          onClick={() => {
            const today = startOfDay(new Date());
            setCursor(today);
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

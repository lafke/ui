import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { cn } from "../../utils/cn";

const paginationButtonClasses = cn(
  "lafke-pagination__button inline-flex items-center justify-center box-border min-w-(--lafke-control-sm) h-(--lafke-control-sm) pointer-coarse:min-w-(--lafke-control-md) pointer-coarse:h-(--lafke-control-md) tabular-nums py-0 px-1 border border-solid border-transparent rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal",
  "text-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
  "disabled:text-lafke-disabled disabled:cursor-not-allowed [&:enabled:hover:not([aria-current])]:bg-lafke-surface-hover",
  "aria-[current=page]:border-lafke-primary aria-[current=page]:bg-lafke-primary aria-[current=page]:text-lafke-on-primary",
);

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** How many page buttons to show at most. */
  siblings?: number;
  className?: string;
}

function windowOf(page: number, count: number, size: number): number[] {
  const length = Math.min(size, count);
  const start = Math.min(Math.max(1, page - Math.floor(length / 2)), count - length + 1);
  return Array.from({ length }, (_, i) => start + i);
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  siblings = 5,
  className,
}: PaginationProps) {
  const nav = useRef<HTMLElement>(null);
  const pressed = useRef<HTMLButtonElement | null>(null);

  // An arrow that reaches the end is disabled, which would drop the focus off the page.
  useLayoutEffect(() => {
    const arrow = pressed.current;
    pressed.current = null;
    if (!arrow?.disabled) return;
    if (document.activeElement === arrow || document.activeElement === document.body)
      nav.current?.querySelector<HTMLElement>('[aria-current="page"]')?.focus();
  }, [page, pageCount]);

  const step = (event: MouseEvent<HTMLButtonElement>, next: number) => {
    pressed.current = event.currentTarget;
    onPageChange(next);
  };

  return (
    <nav
      ref={nav}
      aria-label="Pagination"
      className={cn("lafke-pagination inline-flex gap-1 flex-wrap", className)}
    >
      <button
        type="button"
        className={cn(paginationButtonClasses, "lafke-pagination__arrow")}
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={(event) => step(event, page - 1)}
      >
        <ChevronLeft size={14} aria-hidden="true" />
      </button>
      {windowOf(page, pageCount, siblings).map((value) => (
        <button
          key={value}
          type="button"
          className={paginationButtonClasses}
          aria-label={`Page ${value}`}
          aria-current={value === page ? "page" : undefined}
          onClick={() => onPageChange(value)}
        >
          {value}
        </button>
      ))}
      <button
        type="button"
        className={cn(paginationButtonClasses, "lafke-pagination__arrow")}
        aria-label="Next page"
        disabled={page >= pageCount}
        onClick={(event) => step(event, page + 1)}
      >
        <ChevronRight size={14} aria-hidden="true" />
      </button>
    </nav>
  );
}

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cx } from "../../utils/cx";
import "./pagination.css";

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
  return (
    <nav aria-label="Pagination" className={cx("lafke-pagination", className)}>
      <button
        type="button"
        className="lafke-pagination__button lafke-pagination__arrow"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft size={16} aria-hidden="true" />
      </button>
      {windowOf(page, pageCount, siblings).map((value) => (
        <button
          key={value}
          type="button"
          className="lafke-pagination__button"
          aria-label={`Page ${value}`}
          aria-current={value === page ? "page" : undefined}
          onClick={() => onPageChange(value)}
        >
          {value}
        </button>
      ))}
      <button
        type="button"
        className="lafke-pagination__button lafke-pagination__arrow"
        aria-label="Next page"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </nav>
  );
}

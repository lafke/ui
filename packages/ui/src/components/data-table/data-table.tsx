import { ChevronDown, ChevronUp } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Skeleton } from "../skeleton";

export interface DataTableColumn<Row> {
  key: string;
  header: ReactNode;
  /** Defaults to `row[key]`. */
  cell?: (row: Row) => ReactNode;
  sortable?: boolean;
  width?: string;
}

export type SortDirection = "asc" | "desc";

export interface DataTableProps<Row> {
  columns: DataTableColumn<Row>[];
  rows: Row[];
  /** A stable id per row. */
  getRowId: (row: Row) => string;
  sort?: { key: string; direction: SortDirection } | null;
  onSortChange?: (sort: { key: string; direction: SortDirection }) => void;
  selectedId?: string | null;
  onRowClick?: (row: Row) => void;
  loading?: boolean;
  emptyMessage?: ReactNode;
  caption?: string;
  className?: string;
}

const cellClasses =
  "lafke-table__cell box-content h-13 py-0 px-4 border-0 border-t border-solid border-t-lafke-line text-sm leading-[normal]";
export function DataTable<Row>({
  columns,
  rows,
  getRowId,
  sort,
  onSortChange,
  selectedId,
  onRowClick,
  loading,
  emptyMessage = "No results",
  caption,
  className,
}: DataTableProps<Row>) {
  return (
    <div
      className={cn(
        "lafke-table overflow-hidden border border-solid border-lafke-line rounded-lg bg-lafke-surface text-lafke-default font-lafke-sans",
        className,
      )}
    >
      <table className="lafke-table__grid w-full border-collapse" aria-busy={loading || undefined}>
        {caption ? (
          <caption className="lafke-table__caption absolute size-px overflow-hidden [clip-path:inset(50%)]">
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr>
            {columns.map((column) => {
              const active = sort?.key === column.key ? sort : null;
              return (
                <th
                  className="lafke-table__header box-content leading-[normal] h-10 py-0 px-4 bg-lafke-brand-50 text-lafke-default text-xs font-medium text-left"
                  key={column.key}
                  scope="col"
                  style={{ width: column.width }}
                  aria-sort={
                    active ? (active.direction === "asc" ? "ascending" : "descending") : undefined
                  }
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className="lafke-table__sort [&_svg]:text-lafke-primary inline-flex items-center gap-2 p-0 border-0 bg-transparent text-inherit [font:inherit] cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus"
                      onClick={() =>
                        onSortChange?.({
                          key: column.key,
                          direction: active?.direction === "asc" ? "desc" : "asc",
                        })
                      }
                    >
                      {column.header}
                      {active ? (
                        active.direction === "asc" ? (
                          <ChevronUp size={14} aria-hidden="true" />
                        ) : (
                          <ChevronDown size={14} aria-hidden="true" />
                        )
                      ) : null}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading
            ? [0, 1, 2].map((row) => (
                <tr key={row}>
                  {columns.map((column) => (
                    <td className={cellClasses} key={column.key}>
                      <Skeleton width="70%" />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row) => {
                const id = getRowId(row);
                return (
                  <tr
                    className="lafke-table__row data-[selected]:bg-lafke-brand-50 data-[clickable]:cursor-pointer data-[clickable]:hover:bg-lafke-brand-50 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2"
                    key={id}
                    data-selected={id === selectedId ? "" : undefined}
                    data-clickable={onRowClick ? "" : undefined}
                    aria-selected={selectedId === undefined ? undefined : id === selectedId}
                    tabIndex={onRowClick ? 0 : undefined}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    onKeyDown={
                      onRowClick
                        ? (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              onRowClick(row);
                            }
                          }
                        : undefined
                    }
                  >
                    {columns.map((column) => (
                      <td className={cellClasses} key={column.key}>
                        {column.cell
                          ? column.cell(row)
                          : (row as Record<string, ReactNode>)[column.key]}
                      </td>
                    ))}
                  </tr>
                );
              })}
        </tbody>
      </table>
      {!loading && rows.length === 0 ? (
        <p className="lafke-table__empty m-0 py-12 px-4 border-0 border-t border-solid border-t-lafke-line text-lafke-muted text-sm leading-[normal] text-center">
          {emptyMessage}
        </p>
      ) : null}
    </div>
  );
}

import { ChevronDown, ChevronUp } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { selectedRowMarker } from "../../utils/slots";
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
  /** A rounded frame around the table. Turn it off inside a container that has its own. */
  bordered?: boolean;
  className?: string;
}

const cellClasses =
  "lafke-table__cell box-border h-(--lafke-row-height) py-2 px-3 tabular-nums border-0 border-t border-solid border-t-lafke-line text-sm";
const controls = "a[href],button,input,select,textarea,label,summary,[tabindex]";

/** A click that was meant for something in the row, or that ends a text selection. */
function isForSomethingElse({ target, currentTarget }: MouseEvent<HTMLTableRowElement>) {
  // A menu or dialog opened from a cell is outside the row, though its events still arrive.
  if (!currentTarget.contains(target as Node)) return true;
  if ((target as Element).closest(controls) !== currentTarget) return true;
  const selection = window.getSelection();
  return Boolean(selection?.toString() && currentTarget.contains(selection.anchorNode));
}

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
  bordered = true,
  className,
}: DataTableProps<Row>) {
  return (
    <div
      className={cn(
        "lafke-table overflow-x-auto text-lafke-default font-lafke-sans",
        bordered && "border border-solid border-lafke-line rounded-md",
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
                  className="lafke-table__header box-border h-9 py-0 px-3 bg-lafke-canvas text-lafke-muted text-xs font-medium text-left"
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
                      className="lafke-table__sort [&_svg]:text-lafke-muted inline-flex items-center gap-2 p-0 border-0 bg-transparent text-inherit [font:inherit] cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus"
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
                    className="lafke-table__row data-[selected]:bg-lafke-surface-selected data-[clickable]:cursor-pointer data-[clickable]:not-data-selected:hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2"
                    key={id}
                    data-selected={id === selectedId ? "" : undefined}
                    data-clickable={onRowClick ? "" : undefined}
                    aria-selected={selectedId === undefined ? undefined : id === selectedId}
                    tabIndex={onRowClick ? 0 : undefined}
                    onClick={
                      onRowClick
                        ? (event) => {
                            if (!isForSomethingElse(event)) onRowClick(row);
                          }
                        : undefined
                    }
                    onKeyDown={
                      onRowClick
                        ? (event) => {
                            // Keys pressed on a control inside the row are its own.
                            if (event.target !== event.currentTarget) return;
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              onRowClick(row);
                            }
                          }
                        : undefined
                    }
                  >
                    {columns.map((column, index) => (
                      <td
                        className={cn(
                          cellClasses,
                          index === 0 && id === selectedId && selectedRowMarker,
                        )}
                        key={column.key}
                      >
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
        <p className="lafke-table__empty m-0 py-12 px-4 border-0 border-t border-solid border-t-lafke-line text-lafke-muted text-sm text-center">
          {emptyMessage}
        </p>
      ) : null}
    </div>
  );
}

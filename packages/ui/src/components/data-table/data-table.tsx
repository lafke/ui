import { ChevronDown, ChevronUp } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Skeleton } from "../skeleton";
import "./data-table.css";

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
    <div className={cx("lafke-table", className)}>
      <table aria-busy={loading || undefined}>
        {caption ? <caption className="lafke-table__caption">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => {
              const active = sort?.key === column.key ? sort : null;
              return (
                <th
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
                      className="lafke-table__sort"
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
                    <td key={column.key}>
                      <Skeleton width="70%" />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row) => {
                const id = getRowId(row);
                return (
                  <tr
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
                      <td key={column.key}>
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
      {!loading && rows.length === 0 ? <p className="lafke-table__empty">{emptyMessage}</p> : null}
    </div>
  );
}

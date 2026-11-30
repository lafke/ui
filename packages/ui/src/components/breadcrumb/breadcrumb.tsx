import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./breadcrumb.css";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

export interface BreadcrumbProps {
  /** The last item is the current page. */
  items: BreadcrumbItem[];
  /** Collapse the middle into "…" once there are more items than this. */
  maxItems?: number;
  className?: string;
}

export function Breadcrumb({ items, maxItems, className }: BreadcrumbProps) {
  const collapse = maxItems !== undefined && items.length > maxItems && maxItems >= 2;
  const visible: Array<BreadcrumbItem | "ellipsis"> = collapse
    ? [items[0]!, "ellipsis", ...items.slice(items.length - (maxItems - 1))]
    : items;
  return (
    <nav aria-label="Breadcrumb" className={cx("lafke-breadcrumb", className)}>
      <ol>
        {visible.map((item, index) => {
          const last = index === visible.length - 1;
          return (
            <li key={index}>
              {item === "ellipsis" ? (
                <span className="lafke-breadcrumb__ellipsis" aria-hidden="true">
                  …
                </span>
              ) : last ? (
                <span aria-current="page" className="lafke-breadcrumb__current">
                  {item.label}
                </span>
              ) : (
                <a href={item.href ?? "#"} className="lafke-breadcrumb__link">
                  {item.label}
                </a>
              )}
              {last ? null : (
                <ChevronRight size={14} className="lafke-breadcrumb__sep" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

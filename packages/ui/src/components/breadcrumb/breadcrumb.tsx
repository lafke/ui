import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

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
    <nav aria-label="Breadcrumb" className={cn("lafke-breadcrumb", className)}>
      <ol className="lafke-breadcrumb__list flex flex-wrap items-center gap-2 m-0 p-0 list-none font-lafke-sans font-normal text-sm">
        {visible.map((item, index) => {
          const last = index === visible.length - 1;
          return (
            <li className="lafke-breadcrumb__item inline-flex items-center gap-2" key={index}>
              {item === "ellipsis" ? (
                <span className="lafke-breadcrumb__ellipsis text-lafke-muted" aria-hidden="true">
                  …
                </span>
              ) : last ? (
                <span aria-current="page" className="lafke-breadcrumb__current text-lafke-default">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href ?? "#"}
                  className="lafke-breadcrumb__link text-lafke-primary no-underline hover:underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-2 focus-visible:rounded-sm"
                >
                  {item.label}
                </a>
              )}
              {last ? null : (
                <ChevronRight
                  size={14}
                  className="lafke-breadcrumb__sep text-lafke-muted"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
export interface DescriptionItem {
  term: ReactNode;
  value: ReactNode;
}
export interface DescriptionListProps extends Omit<HTMLAttributes<HTMLDListElement>, "children"> {
  items: readonly DescriptionItem[];
  layout?: "columns" | "stacked";
}
export function DescriptionList({
  items,
  layout = "columns",
  className,
  ...props
}: DescriptionListProps) {
  return (
    <dl
      {...props}
      data-layout={layout}
      className={cn(
        "lafke-description-list @container m-0 font-lafke-sans text-sm text-lafke-default",
        className,
      )}
    >
      {items.map(({ term, value }, i) => (
        <div
          key={i}
          className={cn(
            "lafke-description-list__row grid gap-1 py-3 border-0 border-solid border-lafke-line not-first:border-t first:pt-0 last:pb-0",
            layout === "columns" && "@sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @sm:gap-4",
          )}
        >
          <dt className="lafke-description-list__term font-medium text-lafke-muted wrap-anywhere">
            {term}
          </dt>
          <dd className="lafke-description-list__value min-w-0 m-0 wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

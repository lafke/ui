import { ChevronRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { selectedRowMarker } from "../../utils/slots";
import { Skeleton } from "../skeleton";
import { initials } from "../avatar/avatar";

export interface ListItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Replaces the default leading badge. Pass a string to show its initials. */
  leading?: ReactNode;
  selected?: boolean;
  loading?: boolean;
}

export function ListItem({
  title,
  description,
  leading,
  selected,
  loading,
  className,
  type = "button",
  onClick,
  ...props
}: ListItemProps) {
  const lead = typeof leading === "string" ? initials(leading) : leading;
  return (
    <button
      type={type}
      className={cn(
        "lafke-list-item flex items-center gap-3 box-border w-full py-2.5 px-3 border-0 border-b border-solid border-lafke-line bg-transparent text-lafke-default font-lafke-sans text-left cursor-pointer",
        "enabled:not-data-selected:hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
        "data-[selected]:bg-lafke-surface-selected disabled:text-lafke-disabled disabled:cursor-not-allowed",
        "group/item",
        selected && selectedRowMarker,
        className,
      )}
      aria-current={selected || undefined}
      aria-busy={loading || undefined}
      data-selected={selected ? "" : undefined}
      // As with Button: there is nothing to act on until it has loaded.
      onClick={loading ? (event) => event.preventDefault() : onClick}
      {...props}
    >
      <span
        className="lafke-list-item__leading inline-flex flex-none items-center justify-center size-8 rounded-md bg-lafke-canvas text-lafke-muted text-xs font-medium group-disabled/item:bg-lafke-surface-disabled group-disabled/item:text-lafke-disabled"
        aria-hidden="true"
      >
        {lead}
      </span>
      <span className="lafke-list-item__text flex flex-1 flex-col gap-1 min-w-0">
        {loading ? (
          <>
            <Skeleton width="55%" />
            <Skeleton width="80%" />
          </>
        ) : (
          <>
            <span className="lafke-list-item__title text-sm font-medium">{title}</span>
            {description ? (
              <span className="lafke-list-item__description text-lafke-muted text-xs group-disabled/item:text-lafke-disabled">
                {description}
              </span>
            ) : null}
          </>
        )}
      </span>
      <ChevronRight
        className="lafke-list-item__chevron flex-none text-lafke-muted group-disabled/item:text-lafke-disabled"
        size={16}
        aria-hidden="true"
      />
    </button>
  );
}

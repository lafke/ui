import { ChevronRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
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
  ...props
}: ListItemProps) {
  const lead = typeof leading === "string" ? initials(leading) : leading;
  return (
    <button
      type={type}
      className={cn(
        "lafke-list-item flex items-center gap-4 box-border w-full p-4 border border-solid border-lafke-line rounded-lg bg-lafke-surface text-lafke-default font-lafke-sans text-left cursor-pointer",
        "enabled:hover:bg-lafke-brand-50 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
        "data-[selected]:border-lafke-primary data-[selected]:bg-lafke-brand-50 disabled:text-lafke-disabled disabled:cursor-not-allowed",
        "group/item",
        className,
      )}
      aria-current={selected || undefined}
      aria-busy={loading || undefined}
      data-selected={selected ? "" : undefined}
      {...props}
    >
      <span
        className="lafke-list-item__leading inline-flex flex-none items-center justify-center size-8 rounded-md bg-lafke-brand-50 text-lafke-primary text-xs leading-[normal] font-medium group-disabled/item:bg-lafke-surface-muted group-disabled/item:text-lafke-disabled"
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
        className="lafke-list-item__chevron flex-none text-lafke-primary group-disabled/item:text-lafke-disabled"
        size={16}
        aria-hidden="true"
      />
    </button>
  );
}

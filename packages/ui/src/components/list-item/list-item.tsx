import { ChevronRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Skeleton } from "../skeleton";
import { initials } from "../avatar/avatar";
import "./list-item.css";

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
      className={cx("lafke-list-item", className)}
      aria-current={selected || undefined}
      aria-busy={loading || undefined}
      data-selected={selected ? "" : undefined}
      {...props}
    >
      <span className="lafke-list-item__leading" aria-hidden="true">
        {lead}
      </span>
      <span className="lafke-list-item__text">
        {loading ? (
          <>
            <Skeleton width="55%" />
            <Skeleton width="80%" />
          </>
        ) : (
          <>
            <span className="lafke-list-item__title">{title}</span>
            {description ? (
              <span className="lafke-list-item__description">{description}</span>
            ) : null}
          </>
        )}
      </span>
      <ChevronRight className="lafke-list-item__chevron" size={16} aria-hidden="true" />
    </button>
  );
}

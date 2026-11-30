import { FileText } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./empty-state.css";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Usually a Button. */
  action?: ReactNode;
  icon?: ReactNode;
  tone?: "neutral" | "error";
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  tone = "neutral",
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div className={cx("lafke-empty", className)} data-tone={tone} {...props}>
      <span className="lafke-empty__icon" aria-hidden="true">
        {icon ?? <FileText size={32} strokeWidth={1.5} />}
      </span>
      <p className="lafke-empty__title">{title}</p>
      {description ? <p className="lafke-empty__description">{description}</p> : null}
      {action ? <div className="lafke-empty__action">{action}</div> : null}
    </div>
  );
}

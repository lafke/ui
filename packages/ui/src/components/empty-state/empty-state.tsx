import { FileText } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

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
    <div
      className={cn(
        "lafke-empty flex flex-col items-center gap-2 box-border py-8 px-6 rounded-lg bg-lafke-brand-50 text-lafke-default font-lafke-sans text-center",
        className,
      )}
      data-tone={tone}
      {...props}
    >
      <span
        className={cn(
          "lafke-empty__icon inline-flex",
          tone === "error" ? "text-lafke-danger" : "text-lafke-primary",
        )}
        aria-hidden="true"
      >
        {icon ?? <FileText size={32} strokeWidth={1.5} />}
      </span>
      <p className="lafke-empty__title m-0 mt-2 text-base font-medium">{title}</p>
      {description ? (
        <p className="lafke-empty__description m-0 text-lafke-muted text-sm">{description}</p>
      ) : null}
      {action ? <div className="lafke-empty__action mt-3">{action}</div> : null}
    </div>
  );
}

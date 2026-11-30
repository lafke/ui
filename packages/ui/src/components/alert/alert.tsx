import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./alert.css";

export type AlertTone = "info" | "success" | "warning" | "error";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  title: ReactNode;
  /** Shows a close button that calls this handler. */
  onDismiss?: () => void;
}

const icons = {
  info: Info,
  success: CircleCheck,
  warning: CircleAlert,
  error: CircleAlert,
} satisfies Record<AlertTone, typeof Info>;

export function Alert({
  tone = "info",
  title,
  onDismiss,
  className,
  children,
  ...props
}: AlertProps) {
  const Icon = icons[tone];
  return (
    <div
      role={tone === "error" || tone === "warning" ? "alert" : "status"}
      className={cx("lafke-alert", className)}
      data-tone={tone}
      {...props}
    >
      <Icon className="lafke-alert__icon" size={20} aria-hidden="true" />
      <div className="lafke-alert__body">
        <p className="lafke-alert__title">{title}</p>
        {children ? <div className="lafke-alert__text">{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="lafke-alert__close"
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          <X size={12} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./banner.css";

export type BannerTone = "info" | "success" | "warning" | "error";

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: BannerTone;
  /** The message. */
  title: ReactNode;
  /** A link or button under the message. */
  action?: ReactNode;
  onDismiss?: () => void;
}

const icons = {
  info: Info,
  success: CircleCheck,
  warning: CircleAlert,
  error: CircleAlert,
} satisfies Record<BannerTone, typeof Info>;

export function Banner({
  tone = "info",
  title,
  action,
  onDismiss,
  className,
  ...props
}: BannerProps) {
  const Icon = icons[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cx("lafke-banner", className)}
      data-tone={tone}
      {...props}
    >
      <Icon className="lafke-banner__icon" size={20} aria-hidden="true" />
      <div className="lafke-banner__body">
        <p className="lafke-banner__title">{title}</p>
        {action ? <div className="lafke-banner__action">{action}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="lafke-banner__close"
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          <X size={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

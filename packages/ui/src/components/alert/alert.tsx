import { feedbackTones } from "../../utils/slots";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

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
      className={cn(
        "lafke-alert flex items-start gap-2 box-border px-4 py-3 rounded-md font-lafke-sans",
        feedbackTones[tone],
        className,
      )}
      data-tone={tone}
      {...props}
    >
      <Icon className="lafke-alert__icon flex-none mt-px" size={18} aria-hidden="true" />
      <div className="lafke-alert__body flex-1 min-w-0">
        <p className="lafke-alert__title m-0 text-sm font-medium">{title}</p>
        {children ? (
          <div className="lafke-alert__text mt-1 text-lafke-default text-sm">{children}</div>
        ) : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="lafke-alert__close inline-flex flex-none items-center justify-center size-6 p-0 border-0 rounded-sm bg-transparent text-lafke-default cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1"
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          <X size={12} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

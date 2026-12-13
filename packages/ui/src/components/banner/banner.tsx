import { feedbackTones } from "../../utils/slots";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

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
      className={cn(
        "lafke-banner flex items-start gap-2 box-border py-3 px-4 rounded-md font-lafke-sans",
        feedbackTones[tone],
        className,
      )}
      data-tone={tone}
      {...props}
    >
      <Icon className="lafke-banner__icon flex-none mt-px" size={18} aria-hidden="true" />
      <div className="lafke-banner__body flex-1 min-w-0">
        <p className="lafke-banner__title m-0 text-sm">{title}</p>
        {action ? (
          <div className="lafke-banner__action mt-1 text-xs [&_:is(a,button)]:p-0 [&_:is(a,button)]:border-0 [&_:is(a,button)]:bg-transparent [&_:is(a,button)]:text-inherit [&_:is(a,button)]:[font:inherit] [&_:is(a,button)]:no-underline [&_:is(a,button)]:cursor-pointer">
            {action}
          </div>
        ) : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="lafke-banner__close inline-flex p-1 border-0 rounded-sm bg-transparent text-lafke-default cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus"
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          <X size={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

import { Check, Circle, CircleAlert, RefreshCw } from "lucide-react";
import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../button";
import { Progress } from "../progress";

export type ScanStepStatus = "done" | "active" | "pending" | "error";

export interface ScanStep {
  label: ReactNode;
  status?: ScanStepStatus;
}

export interface ScanProgressProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** "Analyzing…". */
  title: ReactNode;
  /** Under the title, such as "9 / 14 source files". */
  detail?: ReactNode;
  /** 0 to 100. Leave it out while the total is not known. */
  value?: number;
  steps: ScanStep[];
  /** Shows a Cancel button that calls this handler. */
  onCancel?: () => void;
  cancelLabel?: string;
}

const iconClasses = {
  done: "text-lafke-muted",
  pending: "text-lafke-muted",
  active: "text-lafke-primary motion-safe:animate-spin",
  error: "text-lafke-danger",
} satisfies Record<ScanStepStatus, string>;

const icons = {
  done: Check,
  active: RefreshCw,
  pending: Circle,
  error: CircleAlert,
} satisfies Record<ScanStepStatus, typeof Check>;

/** The state of a running analysis: a percentage, a bar, and the steps with where it is now. */
export function ScanProgress({
  title,
  detail,
  value,
  steps,
  onCancel,
  cancelLabel = "Cancel",
  className,
  ...props
}: ScanProgressProps) {
  const known = typeof value === "number";
  const titleId = useId();
  return (
    <section
      className={cn(
        "lafke-scan flex flex-col items-stretch gap-6 box-border py-9 px-10 border border-solid border-lafke-line rounded-lg bg-lafke-surface text-lafke-default font-lafke-sans [@media(max-width:40rem)]:py-6 [@media(max-width:40rem)]:px-5",
        className,
      )}
      aria-busy={known ? value < 100 : true}
      {...props}
    >
      <h2 id={titleId} className="lafke-scan__title m-0 text-3xl font-medium">
        {title}
      </h2>
      <Progress
        aria-labelledby={titleId}
        label={
          detail ? (
            <span className="lafke-scan__detail text-lafke-muted text-sm">{detail}</span>
          ) : undefined
        }
        status={
          known ? (
            <span className="lafke-scan__percent text-lafke-primary text-base font-medium">
              {Math.round(value)}%
            </span>
          ) : undefined
        }
        value={known ? value : null}
        size="large"
      />
      <ol className="lafke-scan__steps flex flex-col gap-3 m-0 p-0 list-none">
        {steps.map((step, index) => {
          const status = step.status ?? "pending";
          const Icon = icons[status];
          return (
            <li
              key={index}
              className="lafke-scan__step flex items-center gap-3 py-2.5 px-3 rounded-md text-lafke-default text-sm font-medium data-[status=active]:bg-lafke-brand-50 data-[status=active]:text-lafke-primary data-[status=error]:text-lafke-danger"
              data-status={status}
              aria-current={status === "active" ? "step" : undefined}
            >
              <Icon
                size={16}
                className={cn("lafke-scan__icon flex-none", iconClasses[status])}
                aria-hidden="true"
              />
              <span>{step.label}</span>
              <span className="lafke-scan__sr absolute size-px overflow-hidden [clip-path:inset(50%)]">
                {status === "done"
                  ? " (done)"
                  : status === "active"
                    ? " (in progress)"
                    : status === "error"
                      ? " (failed)"
                      : ""}
              </span>
            </li>
          );
        })}
      </ol>
      {onCancel ? (
        <Button tone="secondary" onClick={onCancel} className="lafke-scan__cancel self-center">
          {cancelLabel}
        </Button>
      ) : null}
    </section>
  );
}

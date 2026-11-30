import { Check, Circle, CircleAlert, RefreshCw } from "lucide-react";
import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../button";
import { Progress } from "../progress";
import "./scan-progress.css";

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
      className={cx("lafke-scan", className)}
      aria-busy={known ? value < 100 : true}
      {...props}
    >
      <h2 id={titleId} className="lafke-scan__title">
        {title}
      </h2>
      <Progress
        aria-labelledby={titleId}
        label={detail ? <span className="lafke-scan__detail">{detail}</span> : undefined}
        status={
          known ? <span className="lafke-scan__percent">{Math.round(value)}%</span> : undefined
        }
        value={known ? value : null}
        size="large"
      />
      <ol className="lafke-scan__steps">
        {steps.map((step, index) => {
          const status = step.status ?? "pending";
          const Icon = icons[status];
          return (
            <li
              key={index}
              className="lafke-scan__step"
              data-status={status}
              aria-current={status === "active" ? "step" : undefined}
            >
              <Icon size={16} className="lafke-scan__icon" aria-hidden="true" />
              <span>{step.label}</span>
              <span className="lafke-scan__sr">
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
        <Button tone="secondary" onClick={onCancel} className="lafke-scan__cancel">
          {cancelLabel}
        </Button>
      ) : null}
    </section>
  );
}

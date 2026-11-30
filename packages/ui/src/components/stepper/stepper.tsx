import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./stepper.css";

export interface StepperProps {
  steps: ReactNode[];
  /** Zero-based index of the current step. Pass `steps.length` when every step is done. */
  current: number;
  /** Zero-based index of a step that failed. It becomes the current one. */
  errorAt?: number;
  className?: string;
}

export function Stepper({ steps, current, errorAt, className }: StepperProps) {
  return (
    <ol className={cx("lafke-stepper", className)}>
      {steps.map((label, index) => {
        const status =
          index === errorAt
            ? "error"
            : index < current
              ? "complete"
              : index === current
                ? "current"
                : "upcoming";
        return (
          <li
            key={index}
            className="lafke-stepper__step"
            data-status={status}
            aria-current={status === "current" || status === "error" ? "step" : undefined}
          >
            <span className="lafke-stepper__marker">
              {status === "complete" ? (
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
              ) : status === "error" ? (
                <span aria-hidden="true">!</span>
              ) : (
                index + 1
              )}
            </span>
            <span className="lafke-stepper__label">
              {label}
              {status === "error" ? <span className="lafke-stepper__sr"> (error)</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

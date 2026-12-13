import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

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
    <ol className={cn("lafke-stepper flex m-0 p-0 list-none font-lafke-sans", className)}>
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
            className="lafke-stepper__step relative flex flex-1 flex-col items-start gap-3 last:flex-none last:w-8"
            data-status={status}
            aria-current={status === "current" || status === "error" ? "step" : undefined}
          >
            <span className="lafke-stepper__marker relative z-1 inline-flex flex-none items-center justify-center box-border size-8 border border-solid border-transparent rounded-full bg-lafke-brand-50 text-lafke-muted text-sm">
              {status === "complete" ? (
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
              ) : status === "error" ? (
                <span aria-hidden="true">!</span>
              ) : (
                index + 1
              )}
            </span>
            <span className="lafke-stepper__label flex justify-center w-8 text-lafke-muted text-sm whitespace-nowrap">
              {label}
              {status === "error" ? (
                <span className="lafke-stepper__sr absolute size-px overflow-hidden [clip-path:inset(50%)]">
                  {" "}
                  (error)
                </span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

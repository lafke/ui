import { Check, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { passwordRules, passwordStrength, type PasswordRule } from "./policy";

export interface PasswordStrengthProps {
  value: string;
  rules?: PasswordRule[];
  /** The line under the bar, and what the bar is read as. */
  summary?: (met: number, total: number) => string;
  showSummary?: boolean;
  /** Heading of the checklist. */
  title?: ReactNode;
  showRules?: boolean;
  /** Id of the checklist, for the input's aria-describedby. */
  rulesId?: string;
  className?: string;
}

const defaultSummary = (met: number, total: number) =>
  met === total ? "Requirements met" : `${met} of ${total} requirements met`;

/**
 * Shows which requirements a password meets. It does not estimate how hard the password is to
 * guess: "Password1!" can meet them all, so it never calls a password strong.
 */
export function PasswordStrength({
  value,
  rules = passwordRules(),
  summary = defaultSummary,
  showSummary = true,
  title = "Your password must contain:",
  showRules = true,
  rulesId,
  className,
}: PasswordStrengthProps) {
  const { passed, score, total, complete } = passwordStrength(value, rules);
  const text = summary(score, total);
  return (
    <div
      className={cn(
        "lafke-strength flex flex-col gap-2 text-lafke-default font-lafke-sans",
        className,
      )}
      data-complete={complete ? "" : undefined}
    >
      <div
        className="lafke-strength__bar flex gap-1"
        role="meter"
        aria-label="Password requirements"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={score}
        aria-valuetext={text}
      >
        {rules.map((rule, i) => (
          <span
            key={rule.id}
            className={cn(
              "lafke-strength__segment h-1.5 flex-1 rounded-full transition-[background-color] duration-200 motion-reduce:transition-none",
              i >= score
                ? "bg-lafke-surface-active"
                : complete
                  ? "bg-lafke-success"
                  : "bg-lafke-primary",
            )}
            data-filled={i < score ? "" : undefined}
          />
        ))}
      </div>
      {showSummary ? (
        <p className="lafke-strength__summary m-0 text-xs font-medium" aria-live="polite">
          {text}
        </p>
      ) : null}
      {showRules ? (
        <div className="lafke-strength__requirements" id={rulesId}>
          <p className="lafke-strength__title m-0 text-xs font-medium">{title}</p>
          <ul className="lafke-strength__rules flex flex-col gap-1 m-0 mt-2 p-0 list-none">
            {rules.map((rule) => {
              const met = passed.includes(rule.id);
              const Icon = met ? Check : X;
              return (
                <li
                  key={rule.id}
                  className="lafke-strength__rule flex items-center gap-2 text-xs text-lafke-muted data-met:text-lafke-success"
                  data-met={met ? "" : undefined}
                >
                  <Icon size={14} className="lafke-strength__icon flex-none" aria-hidden="true" />
                  <span className="lafke-strength__rule-label">{rule.label}</span>
                  <span className="lafke-strength__state sr-only">{met ? "met" : "not met"}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

import { Check, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { passwordRules, passwordStrength, type PasswordRule } from "./policy";

export interface PasswordStrengthProps {
  value: string;
  rules?: PasswordRule[];
  /** Level names from empty to strongest. The first one is only used for an empty value. */
  levels?: string[];
  levelLabel?: ReactNode;
  showLevel?: boolean;
  /** Heading of the checklist. */
  title?: ReactNode;
  showRules?: boolean;
  /** Id of the checklist, for the input's aria-describedby. */
  rulesId?: string;
  className?: string;
}

const defaultLevels = ["Empty", "Weak", "Fair", "Good", "Strong", "Very strong"];

export function PasswordStrength({
  value,
  rules = passwordRules(),
  levels = defaultLevels,
  levelLabel = "Level",
  showLevel = true,
  title = "Your password must contain:",
  showRules = true,
  rulesId,
  className,
}: PasswordStrengthProps) {
  const { passed, score, total, complete } = passwordStrength(value, rules);
  // Spread the level names over however many rules there are.
  const step = value ? Math.max(1, Math.ceil((score / (total || 1)) * (levels.length - 1))) : 0;
  const level = levels[step] ?? "";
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
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={score}
        aria-valuetext={level}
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
      {showLevel ? (
        <p className="lafke-strength__level m-0 text-xs text-lafke-muted" aria-live="polite">
          {levelLabel}:{" "}
          <span className="lafke-strength__level-name font-medium text-lafke-default">{level}</span>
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

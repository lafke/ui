import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Badge, type BadgeTone } from "../badge";

const driftClasses =
  "lafke-drift overflow-hidden border border-solid border-lafke-line rounded-lg bg-lafke-surface text-lafke-default font-lafke-sans";
const driftValueClasses =
  "lafke-drift__value flex gap-2.5 py-0 px-2 rounded-sm font-lafke-mono font-normal text-sm no-underline [overflow-wrap:anywhere] data-[kind=before]:bg-lafke-danger-subtle data-[kind=before]:text-lafke-danger data-[kind=after]:bg-lafke-success-subtle data-[kind=after]:text-lafke-success";
const driftSrClasses = "lafke-drift__sr absolute size-px overflow-hidden [clip-path:inset(50%)]";

export type DriftStatus = "added" | "removed" | "changed";

export interface DriftChange {
  /** The field that moved, such as "version", "digest", "source.registry" or "trust.status". */
  field: string;
  /** The value in the lockfile. Leave it out when the field is new. */
  before?: string;
  /** The value now. Leave it out when the field is gone. */
  after?: string;
}

export interface DriftEntry {
  /** The artifact, such as "lodash". */
  name: ReactNode;
  /** The ecosystem, such as "npm". */
  ecosystem?: ReactNode;
  status: DriftStatus;
  changes?: DriftChange[];
}

export interface DriftDiffProps extends HTMLAttributes<HTMLElement> {
  entries: DriftEntry[];
  /** What to show when nothing changed. */
  emptyMessage?: ReactNode;
}

const statusTone: Record<DriftStatus, { tone: BadgeTone; label: string }> = {
  added: { tone: "success", label: "Added" },
  removed: { tone: "error", label: "Removed" },
  changed: { tone: "warning", label: "Changed" },
};

/**
 * Trust drift between `lafke.lock` and the current tree: each artifact that was added, removed or
 * changed, and for each field what it was and what it is now.
 */
export function DriftDiff({
  entries,
  emptyMessage = "No trust drift. The lockfile matches the current tree.",
  className,
  ...props
}: DriftDiffProps) {
  if (entries.length === 0) {
    return (
      <section className={cn(driftClasses, className)} data-empty="" {...props}>
        <p className="lafke-drift__empty m-0 py-8 px-4 text-lafke-muted text-sm text-center">
          {emptyMessage}
        </p>
      </section>
    );
  }
  return (
    <section className={cn(driftClasses, className)} {...props}>
      <ul className="lafke-drift__list m-0 p-0 list-none">
        {entries.map((entry, index) => {
          const { tone, label } = statusTone[entry.status];
          return (
            <li
              key={index}
              className="lafke-drift__entry not-first:border-0 not-first:border-t not-first:border-solid not-first:border-t-lafke-line"
            >
              <div className="lafke-drift__header flex items-center gap-3 py-3 px-4 bg-lafke-brand-50">
                <span className="lafke-drift__name text-sm font-medium">{entry.name}</span>
                {entry.ecosystem ? (
                  <span className="lafke-drift__ecosystem flex-1 text-lafke-muted text-xs">
                    {entry.ecosystem}
                  </span>
                ) : null}
                <Badge tone={tone} className="lafke-drift__badge h-5.5 py-0 px-2.5 leading-5">
                  {label}
                </Badge>
              </div>
              {entry.changes?.length ? (
                <dl className="lafke-drift__changes m-0 py-1 px-0">
                  {entry.changes.map((change, i) => (
                    <div
                      key={i}
                      className="lafke-drift__change grid [grid-template-columns:calc(var(--spacing)_*_40)_minmax(0,_1fr)] gap-4 py-1.5 px-4 [@media(max-width:40rem)]:grid-cols-1 [@media(max-width:40rem)]:gap-0.5"
                    >
                      <dt className="lafke-drift__field text-lafke-muted text-xs">
                        {change.field}
                      </dt>
                      <dd className="lafke-drift__values flex flex-col gap-0.5 min-w-0 m-0">
                        {change.before !== undefined ? (
                          <del className={driftValueClasses} data-kind="before">
                            <span
                              className="lafke-drift__mark flex-none w-2.5 select-none"
                              aria-hidden="true"
                            >
                              −
                            </span>
                            <span className={driftSrClasses}>was </span>
                            {change.before}
                          </del>
                        ) : null}
                        {change.after !== undefined ? (
                          <ins className={driftValueClasses} data-kind="after">
                            <span
                              className="lafke-drift__mark flex-none w-2.5 select-none"
                              aria-hidden="true"
                            >
                              +
                            </span>
                            <span className={driftSrClasses}>now </span>
                            {change.after}
                          </ins>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Badge, type BadgeTone } from "../badge";
import "./drift-diff.css";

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
      <section className={cx("lafke-drift", className)} data-empty="" {...props}>
        <p className="lafke-drift__empty">{emptyMessage}</p>
      </section>
    );
  }
  return (
    <section className={cx("lafke-drift", className)} {...props}>
      <ul className="lafke-drift__list">
        {entries.map((entry, index) => {
          const { tone, label } = statusTone[entry.status];
          return (
            <li key={index} className="lafke-drift__entry">
              <div className="lafke-drift__header">
                <span className="lafke-drift__name">{entry.name}</span>
                {entry.ecosystem ? (
                  <span className="lafke-drift__ecosystem">{entry.ecosystem}</span>
                ) : null}
                <Badge tone={tone} className="lafke-drift__badge">
                  {label}
                </Badge>
              </div>
              {entry.changes?.length ? (
                <dl className="lafke-drift__changes">
                  {entry.changes.map((change, i) => (
                    <div key={i} className="lafke-drift__change">
                      <dt>{change.field}</dt>
                      <dd>
                        {change.before !== undefined ? (
                          <del className="lafke-drift__value" data-kind="before">
                            <span className="lafke-drift__mark" aria-hidden="true">
                              −
                            </span>
                            <span className="lafke-drift__sr">was </span>
                            {change.before}
                          </del>
                        ) : null}
                        {change.after !== undefined ? (
                          <ins className="lafke-drift__value" data-kind="after">
                            <span className="lafke-drift__mark" aria-hidden="true">
                              +
                            </span>
                            <span className="lafke-drift__sr">now </span>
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

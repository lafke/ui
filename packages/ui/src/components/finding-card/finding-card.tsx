import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { CodeBlock } from "../code-block";
import { SeverityBadge, type Severity } from "../severity-badge";
import { VersionChange } from "../version-change";
import "./finding-card.css";

/* ------------------------------------------------------------------ list row */

export interface FindingRowProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "title" | "type"
> {
  /** The package, such as "lodash". */
  title: ReactNode;
  /** Under the title, such as "4.17.20 · Direct". */
  meta?: ReactNode;
  severity: Severity;
  /** What is wrong, such as "Command injection". */
  summary: ReactNode;
  /** The first fixed version. Shown as "4.17.21 ↓". */
  fixedVersion?: string;
  selected?: boolean;
}

/** One finding in a list. Pass `onClick` to make it selectable. */
export function FindingRow({
  title,
  meta,
  severity,
  summary,
  fixedVersion,
  selected,
  className,
  ...props
}: FindingRowProps) {
  const clickable = Boolean(props.onClick);
  const content = (
    <>
      <span className="lafke-finding-row__package">
        <span className="lafke-finding-row__title">{title}</span>
        {meta ? <span className="lafke-finding-row__meta">{meta}</span> : null}
      </span>
      <span className="lafke-finding-row__severity">
        <SeverityBadge severity={severity} />
      </span>
      <span className="lafke-finding-row__summary">{summary}</span>
      <span className="lafke-finding-row__fix">
        {fixedVersion ? <VersionChange to={fixedVersion} /> : null}
      </span>
    </>
  );
  if (!clickable) {
    return (
      <div
        className={cx("lafke-finding-row", className)}
        data-selected={selected ? "" : undefined}
        {...(props as HTMLAttributes<HTMLDivElement>)}
      >
        {content}
      </div>
    );
  }
  return (
    <button
      type="button"
      className={cx("lafke-finding-row", className)}
      aria-pressed={selected ?? false}
      data-selected={selected ? "" : undefined}
      data-clickable=""
      {...props}
    >
      {content}
    </button>
  );
}

/* --------------------------------------------------------------- detail card */

export interface FindingCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** "lodash · Command injection" or "SQL injection". */
  title: ReactNode;
  severity: Severity;
  /** An advisory id in small text, such as "CVE-2021-23337". */
  reference?: ReactNode;
  /** Where the problem is, such as "src/routes/search.ts:18–19". */
  location?: ReactNode;
  /** A link at the end, such as "View security advisory" or "CWE-89". */
  link?: { label: string; href: string };
  children?: ReactNode;
}

/** The detail of one finding: the title and severity, then whatever explains it. */
export function FindingCard({
  title,
  severity,
  reference,
  location,
  link,
  className,
  children,
  ...props
}: FindingCardProps) {
  return (
    <article className={cx("lafke-finding", className)} {...props}>
      <header className="lafke-finding__header">
        <h3 className="lafke-finding__title">{title}</h3>
        <SeverityBadge severity={severity} />
      </header>
      {reference ? <p className="lafke-finding__reference">{reference}</p> : null}
      {location ? <p className="lafke-finding__location">{location}</p> : null}
      {children}
      {link ? (
        <a
          className="lafke-finding__link"
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
        >
          {link.label}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ) : null}
    </article>
  );
}

/** A small heading inside a FindingCard, such as "Suggested fix". */
export function FindingCardSection({
  title,
  children,
  className,
  ...props
}: Omit<HTMLAttributes<HTMLDivElement>, "title"> & { title: ReactNode }) {
  return (
    <div className={cx("lafke-finding__section", className)} {...props}>
      <h4 className="lafke-finding__section-title">{title}</h4>
      {children}
    </div>
  );
}

/** A command to run, on the dark panel with the copy icon. For "npm install lodash@4.17.21". */
export function FixCommand({ command, className }: { command: string; className?: string }) {
  return (
    <CodeBlock
      inline
      prompt={false}
      code={command}
      className={cx("lafke-finding__command", className)}
    />
  );
}

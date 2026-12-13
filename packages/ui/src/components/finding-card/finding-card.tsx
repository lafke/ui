import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { selectedRowMarker } from "../../utils/slots";
import { CodeBlock } from "../code-block";
import { SeverityBadge, type Severity } from "../severity-badge";
import { VersionChange } from "../version-change";

const findingRowClasses = cn(
  "lafke-finding-row grid [grid-template-columns:minmax(0,1fr)_6rem_minmax(0,_1.8fr)_7rem] items-center gap-3 box-border w-full py-2.5 px-3 border-0 border-b border-solid border-lafke-line",
  "bg-transparent text-lafke-default font-lafke-sans text-left data-[clickable]:cursor-pointer",
  "data-selected:bg-lafke-surface-selected data-clickable:not-data-selected:hover:bg-lafke-surface-hover data-clickable:focus-visible:outline-2 data-clickable:focus-visible:outline-solid",
  "data-clickable:focus-visible:outline-lafke-focus data-clickable:focus-visible:outline-offset-1",
  "[@media(max-width:48rem)]:grid-cols-[minmax(0,1fr)_auto] [@media(max-width:48rem)]:gap-x-4 [@media(max-width:48rem)]:gap-y-2",
);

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
  /** The first fixed version. Shown as "Fixed in 4.17.21". */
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
      <span className="lafke-finding-row__package flex flex-col gap-0.5 min-w-0 [@media(max-width:48rem)]:col-[1]">
        <span className="lafke-finding-row__title overflow-hidden text-sm font-medium text-ellipsis whitespace-nowrap">
          {title}
        </span>
        {meta ? (
          <span className="lafke-finding-row__meta tabular-nums text-lafke-muted text-xs">
            {meta}
          </span>
        ) : null}
      </span>
      <span className="lafke-finding-row__severity flex [@media(max-width:48rem)]:col-[2] [@media(max-width:48rem)]:row-[1]">
        <SeverityBadge severity={severity} />
      </span>
      <span className="lafke-finding-row__summary wrap-anywhere text-sm [@media(max-width:48rem)]:col-span-full">
        {summary}
      </span>
      <span className="lafke-finding-row__fix flex empty:hidden [@media(max-width:48rem)]:col-span-full">
        {fixedVersion ? (
          <VersionChange to={fixedVersion} className="whitespace-normal wrap-anywhere" />
        ) : null}
      </span>
    </>
  );
  if (!clickable) {
    return (
      <div
        className={cn(findingRowClasses, selected && selectedRowMarker, className)}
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
      className={cn(findingRowClasses, selected && selectedRowMarker, className)}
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
    <article
      className={cn(
        "lafke-finding flex flex-col items-start gap-4 box-border min-w-0 text-lafke-default font-lafke-sans *:max-w-full",
        className,
      )}
      {...props}
    >
      <header className="lafke-finding__header flex flex-wrap items-center justify-between gap-3 w-full">
        <h3 className="lafke-finding__title wrap-anywhere m-0 text-lg font-semibold tracking-tight">
          {title}
        </h3>
        <SeverityBadge severity={severity} />
      </header>
      {reference || location ? (
        <div className="lafke-finding__meta flex flex-wrap gap-x-3 gap-y-1 text-xs text-lafke-muted wrap-anywhere">
          {reference ? (
            <p className="lafke-finding__reference m-0 text-lafke-muted text-xs">{reference}</p>
          ) : null}
          {location ? (
            <p className="lafke-finding__location m-0 font-lafke-mono">{location}</p>
          ) : null}
        </div>
      ) : null}
      {children}
      {link ? (
        <a
          className="lafke-finding__link inline-flex items-center gap-1 text-lafke-primary text-sm font-medium no-underline hover:underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-2 focus-visible:rounded-sm"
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
    <div className={cn("lafke-finding__section flex flex-col gap-2 w-full", className)} {...props}>
      <h4 className="lafke-finding__section-title m-0 text-base font-semibold">{title}</h4>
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
      className={cn(
        "lafke-finding__command data-[inline]:w-full data-[inline]:p-4 [&_pre]:text-sm",
        className,
      )}
    />
  );
}

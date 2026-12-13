import { ArrowDown, WrapText } from "lucide-react";
import {
  memo,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../utils/cn";
import { Button } from "../button";
import { CopyButton } from "../copy-button";
import { SearchField } from "../search-field";
import { ToggleButton } from "../toggle-button";

export type LogLevel = "debug" | "info" | "success" | "warning" | "error";

export interface LogLine {
  text: string;
  level?: LogLevel;
  /** Shown as written, such as "12:04:31". */
  time?: string;
}

export interface LogViewerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The log, oldest first. A string is a line without a level or a time. */
  lines: Array<string | LogLine>;
  /** Tells screen readers which log this is, such as "Scan log". */
  "aria-label": string;
  /** The number of the first line. Raise it when old lines are dropped, so the others keep theirs. */
  startLine?: number;
  lineNumbers?: boolean;
  /** Keeps the newest line in view until the reader scrolls up. */
  follow?: boolean;
  /** Whether long lines wrap at first. The reader can switch it. */
  defaultWrap?: boolean;
  /** The height the log grows to before it scrolls. */
  maxHeight?: string | number;
  /** Shown while there are no lines. */
  emptyText?: ReactNode;
}

const levelLabels = {
  debug: "DEBUG",
  info: "INFO",
  success: "OK",
  warning: "WARN",
  error: "ERROR",
} satisfies Record<LogLevel, string>;

const rowClasses = {
  debug: "text-lafke-inverse-muted",
  info: "",
  success: "",
  warning: "text-lafke-code-warning-text",
  error: "bg-lafke-code-highlight text-lafke-code-highlight-text",
} satisfies Record<LogLevel, string>;

const labelClasses = {
  debug: "text-lafke-inverse-muted",
  info: "text-lafke-inverse-muted",
  success: "text-lafke-code-success-text",
  warning: "",
  error: "",
} satisfies Record<LogLevel, string>;

/** The text with every match of the lower-cased query marked. */
function marked(text: string, query: string) {
  if (!query) return text;
  const lower = text.toLowerCase();
  const parts: ReactNode[] = [];
  let from = 0;
  for (let at = lower.indexOf(query); at !== -1; at = lower.indexOf(query, from)) {
    parts.push(
      text.slice(from, at),
      <mark
        key={at}
        className="lafke-log__match rounded-xs bg-lafke-warning-subtle text-lafke-warning"
      >
        {text.slice(at, at + query.length)}
      </mark>,
    );
    from = at + query.length;
  }
  parts.push(text.slice(from));
  return parts;
}

interface LogRowProps {
  line: string | LogLine;
  number: number | undefined;
  numberWidth: number;
  levels: boolean;
  wrap: boolean;
  query: string;
}

// Memoized, so lines that arrive do not render the ones already there again.
const LogRow = memo(function LogRow({
  line,
  number,
  numberWidth,
  levels,
  wrap,
  query,
}: LogRowProps) {
  const { text, level, time }: LogLine = typeof line === "string" ? { text: line } : line;
  return (
    <div
      className={cn(
        "lafke-log__line flex gap-x-4 px-4 py-0.5",
        wrap && "flex-wrap",
        level && rowClasses[level],
      )}
      data-level={level}
    >
      {number === undefined ? null : (
        <span
          className="lafke-log__number flex-none text-right tabular-nums text-lafke-inverse-muted select-none"
          style={{ width: `${numberWidth}ch` }}
          aria-hidden="true"
        >
          {number}
        </span>
      )}
      {time ? (
        <span className="lafke-log__time flex-none tabular-nums text-lafke-inverse-muted">
          {time}
        </span>
      ) : null}
      {levels ? (
        <span className={cn("lafke-log__level flex-none w-[5ch]", level && labelClasses[level])}>
          {level && levelLabels[level]}
        </span>
      ) : null}
      <span
        className={cn(
          "lafke-log__text flex-1",
          // In a narrow log, a wrapped text goes below its number and time.
          wrap ? "min-w-48 whitespace-pre-wrap wrap-anywhere" : "whitespace-pre",
        )}
      >
        {marked(text, query)}
      </span>
    </div>
  );
});

function plainText(line: string | LogLine) {
  if (typeof line === "string") return line;
  return [line.time, line.level && levelLabels[line.level], line.text].filter(Boolean).join(" ");
}

function atEnd(node: HTMLElement) {
  // Zoomed pages leave a fraction of a pixel.
  return node.scrollHeight - node.scrollTop - node.clientHeight < 4;
}

/**
 * A log with search, line wrapping and copying. Every line is in the page, so pass the last few
 * thousand lines of a very long log.
 */
export function LogViewer({
  lines,
  startLine = 1,
  lineNumbers = true,
  follow = true,
  defaultWrap = false,
  maxHeight = "24rem",
  emptyText = "No log output yet.",
  className,
  "aria-label": label,
  ...props
}: LogViewerProps) {
  const [search, setSearch] = useState("");
  const [wrap, setWrap] = useState(defaultWrap);
  const [below, setBelow] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const stuck = useRef(follow);
  const query = search.toLowerCase();

  const shown = useMemo(
    () =>
      lines
        .map((line, index) => ({ line, number: startLine + index }))
        .filter(({ line }) => {
          if (!query) return true;
          const { text, level }: LogLine = typeof line === "string" ? { text: line } : line;
          // "error" also finds the error lines that do not say so.
          return [text, level && levelLabels[level], level].some((part) =>
            part?.toLowerCase().includes(query),
          );
        }),
    [lines, startLine, query],
  );
  const copied = useMemo(() => shown.map(({ line }) => plainText(line)).join("\n"), [shown]);
  const levels = useMemo(
    () => lines.some((line) => typeof line !== "string" && line.level),
    [lines],
  );
  const numberWidth = String(startLine + lines.length - 1).length;

  useLayoutEffect(() => {
    const node = log.current;
    if (!node) return;
    if (follow && stuck.current) node.scrollTop = node.scrollHeight;
    setBelow(!atEnd(node));
  }, [shown, wrap, follow, maxHeight]);

  return (
    <div
      className={cn(
        "lafke-log box-border w-full overflow-hidden rounded-md border border-solid border-lafke-line bg-lafke-surface",
        className,
      )}
      role="group"
      aria-label={label}
      {...props}
    >
      <div className="lafke-log__toolbar flex flex-wrap items-center gap-2 p-2">
        <SearchField
          className="lafke-log__search flex-1 min-w-40"
          aria-label={`Search ${label}`}
          placeholder="Search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <span
          // Stays in the page to be announced, without taking a second gap while empty.
          className="lafke-log__count empty:-me-2 text-lafke-muted font-lafke-sans text-xs tabular-nums"
          role="status"
        >
          {query ? `${shown.length} of ${lines.length} lines` : null}
        </span>
        <ToggleButton aria-label="Wrap lines" pressed={wrap} onPressedChange={setWrap}>
          <WrapText aria-hidden="true" />
        </ToggleButton>
        <CopyButton text={copied} aria-label={`Copy ${label}`} disabled={!shown.length} />
      </div>
      <div className="lafke-log__body relative">
        <div
          ref={log}
          className="lafke-log__scroll overflow-auto py-2 bg-lafke-inverse text-lafke-on-primary font-lafke-mono text-sm focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-inverse-muted focus-visible:-outline-offset-4"
          style={{ maxHeight }}
          role="log"
          aria-label={label}
          // Filtering brings lines back, which is not news to read out.
          aria-live={query ? "off" : undefined}
          tabIndex={0}
          onScroll={(event) => {
            stuck.current = atEnd(event.currentTarget);
            setBelow(!stuck.current);
          }}
        >
          {shown.length ? (
            <div className={cn("lafke-log__lines", !wrap && "w-max min-w-full")}>
              {shown.map(({ line, number }) => (
                <LogRow
                  key={number}
                  line={line}
                  number={lineNumbers ? number : undefined}
                  numberWidth={numberWidth}
                  levels={levels}
                  wrap={wrap}
                  query={query}
                />
              ))}
            </div>
          ) : (
            <p className="lafke-log__empty m-0 px-4 py-2 font-lafke-sans text-lafke-inverse-muted">
              {lines.length ? `No lines match “${search}”.` : emptyText}
            </p>
          )}
        </div>
        {below ? (
          <Button
            tone="secondary"
            size="small"
            className="lafke-log__latest absolute right-4 bottom-4 shadow-(--lafke-shadow-md)"
            onClick={() => {
              const node = log.current!;
              // The button goes away, so the log takes the focus it had.
              node.focus({ preventScroll: true });
              node.scrollTop = node.scrollHeight;
              stuck.current = true;
              setBelow(false);
            }}
          >
            <ArrowDown size={14} aria-hidden="true" />
            Jump to latest
          </Button>
        ) : null}
      </div>
    </div>
  );
}

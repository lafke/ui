import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface SourceSnippetProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The source. Lines are split on line breaks. */
  code: string;
  /** The number of the first line. Defaults to 1. */
  startLine?: number;
  /**
   * Lines to mark as the problem, by their real line numbers: `[18, 19]` marks those two lines.
   * Use a `[from, to]` pair in a nested array for a range: `[[18, 20]]`.
   */
  highlight?: Array<number | [number, number]>;
  /** Shows the line numbers. Turn it off for a plain block, such as a suggested fix. */
  lineNumbers?: boolean;
  /** Tells screen readers what the block is, such as "Vulnerable code". */
  "aria-label"?: string;
}

function isHighlighted(line: number, highlight: SourceSnippetProps["highlight"]): boolean {
  return (highlight ?? []).some((item) =>
    Array.isArray(item) ? line >= item[0] && line <= item[1] : item === line,
  );
}

/** Code with line numbers on the dark panel, and the offending lines tinted. */
export function SourceSnippet({
  code,
  startLine = 1,
  highlight,
  lineNumbers = true,
  className,
  ...props
}: SourceSnippetProps) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div
      className={cn(
        "lafke-snippet box-border w-full overflow-hidden rounded-md bg-lafke-inverse text-lafke-on-primary font-lafke-mono text-sm",
        className,
      )}
      data-numbered={lineNumbers ? "" : undefined}
      role="group"
      {...props}
    >
      <pre
        className={cn(
          "lafke-snippet__pre m-0 overflow-x-auto [font:inherit] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-inverse-muted focus-visible:-outline-offset-4",
          lineNumbers ? "min-w-max py-3 px-0" : "p-5",
        )}
        tabIndex={0}
      >
        {lines.map((text, index) => {
          const number = startLine + index;
          const marked = isHighlighted(number, highlight);
          return (
            <code
              key={index}
              className={cn(
                "lafke-snippet__line gap-5 [font:inherit] whitespace-pre data-[highlighted]:bg-lafke-code-highlight data-[highlighted]:text-lafke-code-highlight-text",
                lineNumbers ? "flex py-1 px-5" : "block",
              )}
              data-highlighted={marked ? "" : undefined}
            >
              {lineNumbers ? (
                <span
                  className="lafke-snippet__number flex-none w-6 text-lafke-inverse-muted select-none"
                  aria-hidden="true"
                >
                  {number}
                </span>
              ) : null}
              <span className="lafke-snippet__text flex-1">{text || "​"}</span>
              {marked ? (
                <span className="lafke-snippet__sr absolute size-px overflow-hidden [clip-path:inset(50%)]">
                  (flagged line {number})
                </span>
              ) : null}
            </code>
          );
        })}
      </pre>
    </div>
  );
}

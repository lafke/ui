import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./source-snippet.css";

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
      className={cx("lafke-snippet", className)}
      data-numbered={lineNumbers ? "" : undefined}
      role="group"
      {...props}
    >
      <pre tabIndex={0}>
        {lines.map((text, index) => {
          const number = startLine + index;
          const marked = isHighlighted(number, highlight);
          return (
            <code
              key={index}
              className="lafke-snippet__line"
              data-highlighted={marked ? "" : undefined}
            >
              {lineNumbers ? (
                <span className="lafke-snippet__number" aria-hidden="true">
                  {number}
                </span>
              ) : null}
              <span className="lafke-snippet__text">{text || "​"}</span>
              {marked ? <span className="lafke-snippet__sr">(flagged line {number})</span> : null}
            </code>
          );
        })}
      </pre>
    </div>
  );
}

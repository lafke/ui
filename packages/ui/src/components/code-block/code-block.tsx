import { Check, Copy } from "lucide-react";
import { cx } from "../../utils/cx";
import { useCopy } from "../../utils/use-copy";
import "./code-block.css";

export interface CodeBlockProps {
  code: string;
  /** Shown at the top left, such as "Shell". */
  language?: string;
  /** One line with a `$` prompt and an icon-only copy button, for a single command. */
  inline?: boolean;
  /** Shows the `$` before the command of an `inline` block. Turn it off when it is not a shell command. */
  prompt?: boolean;
  className?: string;
}

export function CodeBlock({ code, language, inline, prompt = true, className }: CodeBlockProps) {
  const { copied, copy } = useCopy(code);

  // Both icons sit on top of each other and CSS cross-fades between them.
  const icons = (
    <span className="lafke-code__icons" aria-hidden="true">
      <Copy size={18} className="lafke-code__icon lafke-code__icon--copy" />
      <Check size={18} className="lafke-code__icon lafke-code__icon--check" />
    </span>
  );

  return (
    <div
      className={cx("lafke-code", className)}
      data-inline={inline ? "" : undefined}
      data-copied={copied ? "" : undefined}
    >
      {inline ? (
        <>
          {prompt ? (
            <span className="lafke-code__prompt" aria-hidden="true">
              $
            </span>
          ) : null}
          <pre className="lafke-code__pre" tabIndex={0}>
            <code>{code}</code>
          </pre>
          <button
            type="button"
            className="lafke-code__copy lafke-code__copy--icon"
            aria-label={copied ? "Copied" : "Copy command"}
            onClick={copy}
          >
            {icons}
          </button>
        </>
      ) : (
        <>
          <div className="lafke-code__header">
            <span>{language}</span>
            <button
              type="button"
              className="lafke-code__copy"
              aria-label={copied ? "Copied" : "Copy code"}
              onClick={copy}
            >
              {icons}
              <span className="lafke-code__label" aria-hidden="true">
                <span className="lafke-code__word lafke-code__word--copy">Copy</span>
                <span className="lafke-code__word lafke-code__word--copied">Copied</span>
              </span>
            </button>
          </div>
          <pre className="lafke-code__pre" tabIndex={0}>
            <code>{code}</code>
          </pre>
        </>
      )}
    </div>
  );
}

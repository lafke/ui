import { useState } from "react";
import { cn } from "../../utils/cn";
import { CopyButton } from "../copy-button";

const codePreClasses =
  "lafke-code__pre m-0 overflow-x-auto pt-0 pb-4 px-4 [font-family:inherit] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-inverse-muted focus-visible:-outline-offset-4";
export interface CodeBlockProps {
  code: string;
  /** Shown at the top left, such as "Shell". */
  language?: string;
  /** One line with a `$` prompt and an icon-only copy button, for a single command. */
  inline?: boolean;
  /** Shows the `$` before the command of an `inline` block. Turn it off when it is not a shell command. */
  prompt?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  className?: string;
}

export function CodeBlock({
  code,
  language,
  inline,
  prompt = true,
  copyLabel,
  copiedLabel,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const action = (
    <CopyButton
      variant="code"
      text={code}
      showLabel={!inline}
      label={copyLabel}
      copiedLabel={copiedLabel}
      aria-label={copyLabel ?? (inline ? "Copy command" : "Copy code")}
      onCopiedChange={setCopied}
    />
  );

  return (
    <div
      className={cn(
        "lafke-code [&_code]:font-lafke-mono box-border overflow-hidden p-0 pt-4 rounded-md bg-lafke-inverse text-lafke-on-primary font-lafke-mono text-sm data-[inline]:flex data-[inline]:items-center data-[inline]:gap-4 data-[inline]:py-2.5 data-[inline]:pr-4 data-[inline]:pl-5",
        className,
      )}
      data-inline={inline ? "" : undefined}
      data-copied={copied ? "" : undefined}
    >
      {inline ? (
        <>
          {prompt ? (
            <span
              className="lafke-code__prompt text-lafke-inverse-muted select-none"
              aria-hidden="true"
            >
              $
            </span>
          ) : null}
          <pre className={cn(codePreClasses, "flex-1 min-w-0 p-0 text-sm")} tabIndex={0}>
            <code>{code}</code>
          </pre>
          {action}
        </>
      ) : (
        <>
          <div className="lafke-code__header flex items-center justify-between mt-0 mb-3 mx-4 text-lafke-inverse-muted font-lafke-sans font-normal text-xs">
            <span>{language}</span>
            {action}
          </div>
          <pre className={codePreClasses} tabIndex={0}>
            <code>{code}</code>
          </pre>
        </>
      )}
    </div>
  );
}

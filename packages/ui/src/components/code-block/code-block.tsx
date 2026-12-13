import { Check, Copy } from "lucide-react";
import { cn } from "../../utils/cn";
import { useCopy } from "../../utils/use-copy";

const codePreClasses =
  "lafke-code__pre m-0 overflow-x-auto pt-0 pb-6 px-6 [font-family:inherit] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-brand-300 focus-visible:-outline-offset-4";
const codeCopyClasses =
  "lafke-code__copy inline-flex items-center gap-2 p-0 border-0 bg-transparent text-lafke-on-primary font-lafke-sans font-normal text-xs cursor-pointer motion-reduce:transition-none transition-[color] duration-150 ease-in-out hover:text-lafke-brand-300 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-brand-300 focus-visible:outline-offset-2 focus-visible:rounded-sm";
const codeIconClasses =
  "lafke-code__icon absolute inset-0 transition-[scale,opacity] duration-200 ease-out motion-reduce:transition-none";
// Both words share one grid cell to reserve the width of the longer label.
const codeWordClasses =
  "lafke-code__word [grid-area:1_/_1] motion-reduce:transition-none transition-opacity duration-200 ease-out";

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
    <span className="lafke-code__icons relative flex-none size-4.5" aria-hidden="true">
      <Copy
        size={18}
        className={cn(codeIconClasses, "lafke-code__icon--copy", copied && "scale-50 opacity-0")}
      />
      <Check
        size={18}
        className={cn(codeIconClasses, "lafke-code__icon--check", !copied && "scale-50 opacity-0")}
      />
    </span>
  );

  return (
    <div
      className={cn(
        "lafke-code [&_code]:[font-family:monospace] box-border overflow-hidden p-0 pt-5 rounded-lg bg-lafke-brand-950 text-lafke-on-primary font-lafke-mono text-sm data-[inline]:flex data-[inline]:items-center data-[inline]:gap-4 data-[inline]:py-3.5 data-[inline]:pr-4 data-[inline]:pl-5",
        className,
      )}
      data-inline={inline ? "" : undefined}
      data-copied={copied ? "" : undefined}
    >
      {inline ? (
        <>
          {prompt ? (
            <span
              className="lafke-code__prompt text-lafke-brand-300 select-none"
              aria-hidden="true"
            >
              $
            </span>
          ) : null}
          <pre className={cn(codePreClasses, "flex-1 min-w-0 p-0 text-base")} tabIndex={0}>
            <code>{code}</code>
          </pre>
          <button
            type="button"
            className={cn(codeCopyClasses, "lafke-code__copy--icon size-6 justify-center")}
            aria-label={copied ? "Copied" : "Copy command"}
            onClick={copy}
          >
            {icons}
          </button>
        </>
      ) : (
        <>
          <div className="lafke-code__header flex items-center justify-between mt-0 mb-5 mx-6 text-lafke-brand-200 font-lafke-sans font-normal text-xs">
            <span>{language}</span>
            <button
              type="button"
              className={codeCopyClasses}
              aria-label={copied ? "Copied" : "Copy code"}
              onClick={copy}
            >
              {icons}
              <span className="lafke-code__label inline-grid text-left" aria-hidden="true">
                <span
                  className={cn(codeWordClasses, "lafke-code__word--copy", copied && "opacity-0")}
                >
                  Copy
                </span>
                <span
                  className={cn(
                    codeWordClasses,
                    "lafke-code__word--copied",
                    !copied && "opacity-0",
                  )}
                >
                  Copied
                </span>
              </span>
            </button>
          </div>
          <pre className={codePreClasses} tabIndex={0}>
            <code>{code}</code>
          </pre>
        </>
      )}
    </div>
  );
}

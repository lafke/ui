import { Check, Copy } from "lucide-react";
import {
  isValidElement,
  useRef,
  type ComponentPropsWithoutRef,
  type HTMLAttributes,
  type ReactElement,
} from "react";
import { cx } from "../../utils/cx";
import { useCopy } from "../../utils/use-copy";

/**
 * The Markdown styles from Figma, for rendered Markdown or MDX: headings, paragraphs, links,
 * lists, quotes, rules, code blocks and tables placed directly inside it.
 *
 * ```tsx
 * <Prose><Markdown components={proseComponents}>{text}</Markdown></Prose>
 * ```
 *
 * The same styles are available as plain CSS, for pages without React: `@lafke/tokens/prose.css`
 * and `class="lafke-prose"`.
 */
export function Prose({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("lafke-prose", className)} {...props} />;
}

/** The language of a fenced code block, from the `language-xxx` class its <code> carries. */
function languageOf(children: ComponentPropsWithoutRef<"pre">["children"]): string | undefined {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement(child)) return undefined;
  const className = (child as ReactElement<{ className?: string }>).props.className;
  return className?.match(/(?:^|\s)language-([\w-]+)/)?.[1];
}

/**
 * A code block with its language label and a Copy button. Hand it to a Markdown renderer as the
 * `pre` component: `<Markdown components={{ pre: ProsePre }}>`, or use `proseComponents`.
 */
export function ProsePre({
  children,
  "data-language": language,
  ...props
}: ComponentPropsWithoutRef<"pre"> & { "data-language"?: string }) {
  const ref = useRef<HTMLPreElement>(null);
  const { copied, copy } = useCopy(() => ref.current?.querySelector("code")?.textContent ?? "");
  return (
    <pre ref={ref} data-language={language ?? languageOf(children)} {...props}>
      {children}
      <button
        type="button"
        className="lafke-prose__copy"
        aria-label={copied ? "Copied" : "Copy code"}
        data-copied={copied ? "" : undefined}
        onClick={copy}
      >
        <span className="lafke-prose__copy-icons" aria-hidden="true">
          <Copy size={18} data-icon="copy" />
          <Check size={18} data-icon="check" />
        </span>
        <span className="lafke-prose__copy-label" aria-hidden="true">
          <span>Copy</span>
          <span>Copied</span>
        </span>
      </button>
    </pre>
  );
}

/** For react-markdown and MDX: `components={proseComponents}` gives code blocks a Copy button. */
export const proseComponents = { pre: ProsePre };

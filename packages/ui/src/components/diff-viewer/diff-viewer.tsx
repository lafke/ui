import { UnfoldVertical } from "lucide-react";
import { useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { CopyButton } from "../copy-button";
import { SegmentedControl } from "../segmented-control";
import { diffLines, fold, pair, type Line } from "./diff";

export type DiffViewMode = "unified" | "split";

export interface DiffViewerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The old text. Leave it empty for a new file. */
  before: string;
  /** The new text. Leave it empty for a deleted file. */
  after: string;
  /** Tells screen readers which change this is, such as "Changes to go.mod". */
  "aria-label": string;
  /** Shown at the top left, such as the path of the file. */
  filename?: ReactNode;
  /** One column, or old and new side by side. */
  view?: DiffViewMode;
  defaultView?: DiffViewMode;
  onViewChange?: (view: DiffViewMode) => void;
  /** Unchanged lines kept around each change. The rest are folded. `Infinity` shows them all. */
  context?: number;
  /** The height the diff grows to before it scrolls. */
  maxHeight?: string | number;
}

const kinds = {
  equal: { mark: "", spoken: "", row: "", sign: "", word: "" },
  delete: {
    mark: "−",
    spoken: "Removed: ",
    row: "bg-lafke-code-highlight",
    sign: "text-lafke-code-highlight-text",
    word: "bg-lafke-code-highlight-text/20",
  },
  insert: {
    mark: "+",
    spoken: "Added: ",
    row: "bg-lafke-code-success-text/12",
    sign: "text-lafke-code-success-text",
    word: "bg-lafke-code-success-text/25",
  },
} satisfies Record<Line["type"], Record<"mark" | "spoken" | "row" | "sign" | "word", string>>;

const numberClasses =
  "lafke-diff__number py-0.5 px-2 align-top text-right tabular-nums text-lafke-inverse-muted select-none";

/** The line number, sign and text of one side. An absent line leaves its cells blank. */
function Cells({ line, numbers, wrap }: { line?: Line; numbers: number[]; wrap?: boolean }) {
  const kind = line && kinds[line.type];
  return (
    <>
      {numbers.map((side) => (
        <td key={side} className={cn(numberClasses, kind?.row)}>
          {line && (side ? line.new : line.old)}
        </td>
      ))}
      <td
        className={cn(
          "lafke-diff__sign py-0.5 px-0 align-top text-center select-none",
          kind?.row,
          kind?.sign,
        )}
      >
        <span aria-hidden="true">{kind?.mark}</span>
        {kind?.spoken ? <span className="lafke-diff__spoken sr-only">{kind.spoken}</span> : null}
      </td>
      <td
        className={cn(
          "lafke-diff__code py-0.5 ps-0 pe-4 align-top",
          wrap ? "whitespace-pre-wrap wrap-anywhere" : "whitespace-pre",
          !line && "bg-lafke-on-primary/5",
          kind?.row,
        )}
      >
        {line?.parts
          ? line.parts.map((part, index) =>
              part.changed ? (
                <span key={index} className={cn("lafke-diff__word rounded-xs", kind?.word)}>
                  {part.text}
                </span>
              ) : (
                part.text
              ),
            )
          : line?.text}
      </td>
    </>
  );
}

/** A line or code diff of two texts, in one column or two. */
export function DiffViewer({
  before,
  after,
  filename,
  view,
  defaultView = "unified",
  onViewChange,
  context = 3,
  maxHeight = "24rem",
  className,
  "aria-label": label,
  ...props
}: DiffViewerProps) {
  const [ownView, setOwnView] = useState(defaultView);
  const current = view ?? ownView;
  const lines = useMemo(() => diffLines(before, after), [before, after]);
  const blocks = useMemo(() => fold(lines, context), [lines, context]);
  // Kept with the lines they belong to, so another text starts folded.
  const [opened, setOpened] = useState({ of: lines, blocks: new Set<number>() });
  const scroll = useRef<HTMLDivElement>(null);

  const added = lines.filter((line) => line.type === "insert").length;
  const removed = lines.filter((line) => line.type === "delete").length;
  const split = current === "split";
  const digits = String(lines.length).length;
  // A table column ignores calc(), so the cell's padding is counted in characters too.
  const number = { width: `${digits + 3}ch` };
  const columns = split ? 6 : 4;

  function rows(block: Line[]) {
    if (split) {
      return pair(block).map(([left, right]) => (
        <tr key={`${left?.old ?? ""}:${right?.new ?? ""}`} className="lafke-diff__row">
          <Cells line={left} numbers={[0]} wrap />
          <Cells line={right} numbers={[1]} wrap />
        </tr>
      ));
    }
    return block.map((line) => (
      <tr
        key={`${line.old ?? ""}:${line.new ?? ""}`}
        className="lafke-diff__row"
        data-type={line.type}
      >
        <Cells line={line} numbers={[0, 1]} />
      </tr>
    ));
  }

  return (
    <div
      className={cn(
        "lafke-diff box-border w-full overflow-hidden rounded-md border border-solid border-lafke-line bg-lafke-surface",
        className,
      )}
      {...props}
    >
      <div className="lafke-diff__header flex flex-wrap items-center gap-2 p-2">
        <span className="lafke-diff__filename flex-1 min-w-32 truncate px-1 font-lafke-mono text-sm text-lafke-default">
          {filename}
        </span>
        <span className="lafke-diff__stats flex gap-2 font-lafke-mono text-xs tabular-nums">
          <span className="lafke-diff__added text-lafke-success" aria-hidden="true">
            +{added}
          </span>
          <span className="lafke-diff__removed text-lafke-danger" aria-hidden="true">
            −{removed}
          </span>
          <span className="lafke-diff__summary sr-only">
            {added} added, {removed} removed
          </span>
        </span>
        <SegmentedControl
          aria-label={`View of ${label}`}
          options={[
            { value: "unified", label: "Unified" },
            { value: "split", label: "Split" },
          ]}
          value={current}
          onValueChange={(next) => {
            setOwnView(next as DiffViewMode);
            onViewChange?.(next as DiffViewMode);
          }}
        />
        <CopyButton text={after} aria-label="Copy new text" disabled={!after} />
      </div>
      {/* Positioned, so the hidden text in the table scrolls with it and does not widen the page. */}
      <div
        ref={scroll}
        className="lafke-diff__scroll relative overflow-auto bg-lafke-inverse text-lafke-on-primary font-lafke-mono text-sm focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-inverse-muted focus-visible:-outline-offset-4"
        style={{ maxHeight }}
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {added || removed ? (
          <table
            className={cn(
              "lafke-diff__table border-collapse [font:inherit]",
              // Two columns of code need room, so a narrow diff scrolls sideways.
              split ? "w-full min-w-160 table-fixed" : "w-max min-w-full",
            )}
          >
            <colgroup>
              {split ? (
                [0, 1].map((side) => [
                  <col key={`${side}n`} style={number} />,
                  <col key={`${side}s`} className="lafke-diff__sign-col w-[3ch]" />,
                  <col key={`${side}c`} />,
                ])
              ) : (
                <>
                  <col style={number} />
                  <col style={number} />
                  <col className="lafke-diff__sign-col w-[3ch]" />
                  <col />
                </>
              )}
            </colgroup>
            {blocks.map((block, index) => (
              <tbody key={index} className="lafke-diff__block">
                {block.folded && !(opened.of === lines && opened.blocks.has(index)) ? (
                  <tr className="lafke-diff__fold">
                    <td colSpan={columns} className="lafke-diff__fold-cell p-0">
                      <button
                        type="button"
                        className="lafke-diff__unfold sticky left-0 flex items-center gap-2 py-1 px-4 border-0 bg-transparent text-lafke-inverse-muted font-lafke-sans text-xs cursor-pointer hover:text-lafke-on-primary focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-inverse-muted focus-visible:-outline-offset-2"
                        onClick={() => {
                          // The button goes away, so the diff takes the focus it had.
                          scroll.current?.focus({ preventScroll: true });
                          setOpened({
                            of: lines,
                            blocks: new Set(opened.of === lines ? opened.blocks : []).add(index),
                          });
                        }}
                      >
                        <UnfoldVertical size={14} aria-hidden="true" />
                        Show {block.lines.length} unchanged lines
                      </button>
                    </td>
                  </tr>
                ) : (
                  rows(block.lines)
                )}
              </tbody>
            ))}
          </table>
        ) : (
          <p className="lafke-diff__empty m-0 py-4 px-4 font-lafke-sans text-lafke-inverse-muted">
            No changes.
          </p>
        )}
      </div>
    </div>
  );
}

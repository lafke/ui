import { ChevronDown, ChevronRight } from "lucide-react";
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface TreeNode {
  id: string;
  label: ReactNode;
  children?: TreeNode[];
  disabled?: boolean;
}

export interface TreeViewProps {
  nodes: TreeNode[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  defaultExpanded?: string[];
  /** The accessible name of the tree. */
  "aria-label": string;
  className?: string;
}

export function TreeView({
  nodes,
  selectedId,
  onSelect,
  defaultExpanded = [],
  className,
  "aria-label": label,
}: TreeViewProps) {
  const [expanded, setExpanded] = useState(() => new Set(defaultExpanded));
  const [focused, setFocused] = useState<string>();
  const base = useId();

  function toggle(id: string, open?: boolean) {
    setExpanded((current) => {
      const next = new Set(current);
      if (open ?? !next.has(id)) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  // One row is in the tab order, as in any tree: the one last focused, else the selected one.
  const visible: TreeNode[] = [];
  (function walk(list: TreeNode[]) {
    for (const node of list) {
      visible.push(node);
      if (node.children?.length && expanded.has(node.id)) walk(node.children);
    }
  })(nodes);
  const tabStop = [focused, selectedId].find((id) => visible.some((node) => node.id === id));
  const first = visible.find((node) => !node.disabled) ?? visible[0];

  function onKeyDown(event: KeyboardEvent<HTMLLIElement>, node: TreeNode) {
    // Rows are nested, so a key also reaches the rows above the focused one.
    const item = event.currentTarget;
    if (event.target !== item || event.altKey || event.ctrlKey || event.metaKey) return;
    const branch = Boolean(node.children?.length);
    const open = expanded.has(node.id);
    const items = [
      ...item.closest('[role="tree"]')!.querySelectorAll<HTMLElement>('[role="treeitem"]'),
    ];
    const at = items.indexOf(item);
    const rtl = getComputedStyle(item).direction === "rtl";
    const key =
      rtl && event.key === "ArrowLeft"
        ? "ArrowRight"
        : rtl && event.key === "ArrowRight"
          ? "ArrowLeft"
          : event.key;
    if (key === "ArrowDown") items[at + 1]?.focus();
    else if (key === "ArrowUp") items[at - 1]?.focus();
    else if (key === "Home") items[0]?.focus();
    else if (key === "End") items.at(-1)?.focus();
    else if (key === "ArrowRight" && branch) {
      if (open) items[at + 1]?.focus();
      else toggle(node.id, true);
    } else if (key === "ArrowLeft") {
      if (branch && open) toggle(node.id, false);
      else item.parentElement?.closest<HTMLElement>('[role="treeitem"]')?.focus();
    } else if (key === "Enter" || key === " ") {
      if (node.disabled) {
        // Nothing to do, but Space must not scroll the page.
      } else if (branch) toggle(node.id);
      else onSelect?.(node.id);
    } else if (key.length === 1) {
      // Typing a letter jumps to the next row that starts with it.
      const match = [...items.slice(at + 1), ...items.slice(0, at)].find((other) =>
        other.firstElementChild?.textContent
          ?.trim()
          .toLocaleLowerCase()
          .startsWith(key.toLocaleLowerCase()),
      );
      if (!match) return;
      match.focus();
    } else return;
    event.preventDefault();
  }

  function renderNodes(list: TreeNode[], level: number): ReactNode {
    return list.map((node) => {
      const branch = Boolean(node.children?.length);
      const open = expanded.has(node.id);
      return (
        <li
          key={node.id}
          role="treeitem"
          aria-expanded={branch ? open : undefined}
          aria-selected={selectedId === undefined ? undefined : node.id === selectedId}
          aria-disabled={node.disabled || undefined}
          // Named by its own row, not by the rows nested in it.
          aria-labelledby={`${base}-${encodeURIComponent(node.id)}`}
          className="lafke-tree__item outline-none"
          tabIndex={node.id === (tabStop ?? first?.id) ? 0 : -1}
          onFocus={(event) => {
            if (event.target === event.currentTarget) setFocused(node.id);
          }}
          onKeyDown={(event) => onKeyDown(event, node)}
        >
          <div
            id={`${base}-${encodeURIComponent(node.id)}`}
            className="lafke-tree__row hover:not-data-[disabled]:bg-lafke-surface-hover flex items-center gap-2 min-h-8 py-0 px-2 rounded-md text-lafke-muted text-sm cursor-pointer data-[branch]:text-lafke-default data-[branch]:font-medium [[role=treeitem]:focus-visible>&]:outline-2 [[role=treeitem]:focus-visible>&]:outline-solid [[role=treeitem]:focus-visible>&]:outline-lafke-focus [[role=treeitem]:focus-visible>&]:-outline-offset-2 data-[selected]:bg-lafke-surface-selected data-[selected]:text-lafke-primary data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed"
            data-selected={node.id === selectedId ? "" : undefined}
            data-branch={branch ? "" : undefined}
            data-disabled={node.disabled ? "" : undefined}
            onClick={() => {
              if (node.disabled) return;
              if (branch) toggle(node.id);
              else onSelect?.(node.id);
            }}
          >
            {branch ? (
              open ? (
                <ChevronDown size={14} aria-hidden="true" />
              ) : (
                <ChevronRight size={14} aria-hidden="true" />
              )
            ) : null}
            {node.label}
          </div>
          {branch && open ? (
            <ul
              role="group"
              className="lafke-tree__group m-0 p-0 list-none font-lafke-sans ml-4 pl-2 border-0 border-l border-solid border-l-lafke-line"
            >
              {renderNodes(node.children!, level + 1)}
            </ul>
          ) : null}
        </li>
      );
    });
  }

  return (
    <ul
      role="tree"
      aria-label={label}
      className={cn(
        "lafke-tree m-0 list-none font-lafke-sans box-border p-2 border border-solid border-lafke-line rounded-md bg-lafke-surface",
        className,
      )}
    >
      {renderNodes(nodes, 0)}
    </ul>
  );
}

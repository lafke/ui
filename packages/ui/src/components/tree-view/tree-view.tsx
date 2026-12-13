import { ChevronDown, ChevronRight } from "lucide-react";
import { useState, type KeyboardEvent, type ReactNode } from "react";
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

  function toggle(id: string, open?: boolean) {
    setExpanded((current) => {
      const next = new Set(current);
      if (open ?? !next.has(id)) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function onKeyDown(event: KeyboardEvent, node: TreeNode) {
    const branch = Boolean(node.children?.length);
    if (event.key === "ArrowRight" && branch) toggle(node.id, true);
    else if (event.key === "ArrowLeft" && branch) toggle(node.id, false);
    else if (event.key === "Enter" || event.key === " ") {
      if (branch) toggle(node.id);
      else if (!node.disabled) onSelect?.(node.id);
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
        >
          <div
            className="lafke-tree__row hover:not-data-[disabled]:bg-lafke-surface-hover flex items-center gap-2 min-h-8 py-0 px-2 rounded-md text-lafke-muted text-sm cursor-pointer data-[branch]:text-lafke-default data-[branch]:font-medium focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2 data-[selected]:bg-lafke-surface-selected data-[selected]:text-lafke-primary data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed"
            tabIndex={node.disabled ? -1 : 0}
            data-selected={node.id === selectedId ? "" : undefined}
            data-branch={branch ? "" : undefined}
            data-disabled={node.disabled ? "" : undefined}
            onClick={() => {
              if (node.disabled) return;
              if (branch) toggle(node.id);
              else onSelect?.(node.id);
            }}
            onKeyDown={(event) => onKeyDown(event, node)}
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

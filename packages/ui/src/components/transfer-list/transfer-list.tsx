import {
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SearchX,
  type LucideIcon,
} from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { RequiredGuard, useFormReset } from "../../utils/form";
import { checkboxClasses } from "../../utils/slots";
import { Card } from "../card";
import { EmptyState } from "../empty-state";
import { Field, type FieldRenderProps } from "../field";
import { IconButton } from "../icon-button";
import { SearchField } from "../search-field";
import { Tooltip } from "../tooltip";

export interface TransferListItem {
  value: string;
  label: string;
  /** A second line under the label. It is searched too. */
  description?: string;
  /** Stays on its side. */
  disabled?: boolean;
}

export interface TransferListProps {
  label: ReactNode;
  /** Helper text under the lists. Replaced by `error` while the field is invalid. */
  description?: ReactNode;
  error?: ReactNode;
  /** Every item on either side. A value without one is not shown, submitted or reported. */
  items: readonly TransferListItem[];
  /** Values on the chosen side of a controlled list, in the order they are shown. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** Names the list on the left, and the one on the right. */
  sourceLabel?: string;
  targetLabel?: string;
  /** Adds a search box above each list. */
  searchable?: boolean;
  /** Submits each chosen value with a form under this name. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

/** Cursor, selection and search of one side. */
function useList(items: readonly TransferListItem[]) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set());
  const [active, setActive] = useState<string>();
  // Where a Shift+click range starts.
  const anchor = useRef<string>(undefined);
  const needle = query.trim().toLocaleLowerCase();
  const visible = needle
    ? items.filter((item) =>
        `${item.label}\n${item.description ?? ""}`.toLocaleLowerCase().includes(needle),
      )
    : items;
  const movable = visible.filter((item) => !item.disabled);
  return {
    query,
    setQuery,
    picked,
    setPicked,
    anchor,
    visible,
    movable,
    // A search hides items, and hidden ones are never moved by surprise.
    selected: movable.filter((item) => picked.has(item.value)).map((item) => item.value),
    active: visible.some((item) => item.value === active) ? active : visible[0]?.value,
    setActive,
  };
}

type List = ReturnType<typeof useList>;

export function TransferList({
  label,
  description,
  error,
  required,
  disabled,
  id,
  className,
  ...props
}: TransferListProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      required={required}
      disabled={disabled}
      id={id}
      className={cn("lafke-transfer w-full min-w-0", className)}
    >
      {(field) => <Lists {...props} field={field} required={required} disabled={disabled} />}
    </Field>
  );
}

function Lists({
  field,
  items,
  value,
  defaultValue,
  onValueChange,
  sourceLabel = "Available",
  // Not "Selected": that is the word for the ticked items on either side.
  targetLabel = "Chosen",
  searchable,
  name,
  required,
  disabled,
}: Omit<TransferListProps, "label" | "description" | "error" | "id" | "className"> & {
  field: FieldRenderProps;
}) {
  const [own, setOwn] = useState<readonly string[]>(defaultValue ?? []);
  const [announcement, setAnnouncement] = useState("");
  const byValue = new Map(items.map((item) => [item.value, item]));
  // What is shown is what is submitted. Other values are held until the next move, so that
  // items which arrive after the value still show up.
  const chosen = [...new Set(value ?? own)].filter((key) => byValue.has(key));
  const source = useList(items.filter((item) => !chosen.includes(item.value)));
  const target = useList(chosen.map((key) => byValue.get(key)!));
  const group = useRef<HTMLDivElement>(null);

  useFormReset(group, () => {
    setOwn(defaultValue ?? []);
    source.setPicked(new Set());
    target.setPicked(new Set());
    setAnnouncement("");
  });

  const move = (from: List, values: readonly string[]) => {
    if (disabled || !values.length) return;
    const adding = from === source;
    const next = adding ? [...chosen, ...values] : chosen.filter((key) => !values.includes(key));
    // Leave the cursor where the moved items were.
    const at = from.visible.findIndex((item) => item.value === from.active);
    const stays = (item: TransferListItem) => !values.includes(item.value);
    const rest = from.visible.filter(stays);
    from.setActive(
      rest[Math.min(from.visible.slice(0, at).filter(stays).length, rest.length - 1)]?.value,
    );
    from.setPicked(new Set());
    setOwn(next);
    onValueChange?.([...next]);
    const count = values.length === 1 ? "1 item" : `${values.length} items`;
    setAnnouncement(`${count} moved to ${adding ? targetLabel : sourceLabel}.`);
  };

  const shared = { field, disabled, searchable };
  const keys = (list: List) => list.movable.map((item) => item.value);
  const action = (label: string, Icon: LucideIcon, list: List, values: readonly string[]) => (
    <Tooltip content={label}>
      <IconButton
        tone="secondary"
        size="small"
        className="lafke-transfer__action pointer-coarse:size-11 aria-disabled:bg-lafke-surface-disabled! aria-disabled:border-transparent! aria-disabled:text-lafke-disabled! aria-disabled:cursor-not-allowed"
        aria-label={label}
        // Not `disabled`: a button that just emptied its list would drop the focus.
        aria-disabled={disabled || !values.length || undefined}
        onClick={() => move(list, values)}
      >
        {/* The lists are stacked in a narrow space, so the arrows turn to point down and up. */}
        <Icon className="lafke-transfer__arrow size-4 rotate-90 @lg:rotate-0" aria-hidden="true" />
      </IconButton>
    </Tooltip>
  );
  return (
    <div
      ref={group}
      id={field.id}
      className="lafke-transfer__group @container relative min-w-0"
      role="group"
      aria-labelledby={field.labelId}
      aria-describedby={field.describedBy}
    >
      <div className="lafke-transfer__layout flex flex-col gap-2 @lg:flex-row">
        <Panel {...shared} list={source} title={sourceLabel} move={(v) => move(source, v)} />
        <div className="lafke-transfer__actions flex flex-none justify-center gap-2 @lg:flex-col">
          {action("Add all", ChevronsRight, source, keys(source))}
          {action("Add selected", ChevronRight, source, source.selected)}
          {action("Remove selected", ChevronLeft, target, target.selected)}
          {action("Remove all", ChevronsLeft, target, keys(target))}
        </div>
        <Panel
          {...shared}
          list={target}
          title={targetLabel}
          move={(v) => move(target, v)}
          removes
          required={required}
        />
      </div>
      <span className="lafke-transfer__status sr-only" role="status">
        {announcement}
      </span>
      {name
        ? chosen.map((key) => (
            <input key={key} type="hidden" name={name} value={key} disabled={disabled} />
          ))
        : null}
      {required && (
        <RequiredGuard
          empty={!chosen.length}
          disabled={disabled}
          // The first list is where something can be picked.
          onFocus={() => group.current?.querySelector<HTMLElement>('[role="listbox"]')?.focus()}
        />
      )}
    </div>
  );
}

function Panel({
  field,
  list,
  title,
  move,
  removes,
  searchable,
  required,
  disabled,
}: {
  field: FieldRenderProps;
  list: List;
  title: string;
  move: (values: readonly string[]) => void;
  /** The chosen side, where Delete and Backspace move items back. */
  removes?: boolean;
  searchable?: boolean;
  required?: boolean;
  disabled?: boolean;
}) {
  const base = useId();
  const { visible, movable, selected, picked, active } = list;
  const activeIndex = visible.findIndex((item) => item.value === active);
  const optionId = (index: number) => `${base}-option-${index}`;

  const toggle = (item: TransferListItem) => {
    if (disabled || item.disabled) return;
    const next = new Set(picked);
    if (!next.delete(item.value)) next.add(item.value);
    list.setPicked(next);
  };

  const go = (index: number, extend: boolean) => {
    const item = visible[Math.max(0, Math.min(visible.length - 1, index))];
    if (!item) return;
    list.setActive(item.value);
    if (extend && item.value !== active) toggle(item);
    document
      .getElementById(optionId(visible.indexOf(item)))
      ?.scrollIntoView?.({ block: "nearest" });
  };

  const click = (item: TransferListItem, range: boolean) => {
    if (disabled) return;
    list.setActive(item.value);
    const from = visible.findIndex((other) => other.value === list.anchor.current);
    if (!range || from < 0) {
      list.anchor.current = item.value;
      toggle(item);
      return;
    }
    const to = visible.indexOf(item);
    const between = visible.slice(Math.min(from, to), Math.max(from, to) + 1);
    list.setPicked(new Set([...picked, ...between.filter((o) => !o.disabled).map((o) => o.value)]));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (disabled || !visible.length) return;
    const item = visible[activeIndex];
    const command = event.metaKey || event.ctrlKey;
    if (event.key === "ArrowDown") go(activeIndex + 1, event.shiftKey);
    else if (event.key === "ArrowUp") go(activeIndex - 1, event.shiftKey);
    else if (event.key === "Home") go(0, false);
    else if (event.key === "End") go(visible.length - 1, false);
    else if (event.key === " ") {
      list.anchor.current = item?.value;
      if (item) toggle(item);
    } else if (command && event.key.toLowerCase() === "a")
      list.setPicked(
        new Set(selected.length === movable.length ? [] : movable.map((o) => o.value)),
      );
    else if (event.key === "Enter" || (removes && ["Delete", "Backspace"].includes(event.key)))
      move(selected.length ? selected : item && !item.disabled ? [item.value] : []);
    else if (event.key.length === 1 && !command && !event.altKey) {
      // Typing a letter jumps to the next item that starts with it.
      const letter = event.key.toLocaleLowerCase();
      const after = [...visible.slice(activeIndex + 1), ...visible.slice(0, activeIndex + 1)];
      const match = after.find((o) => o.label.toLocaleLowerCase().startsWith(letter));
      if (!match) return;
      go(visible.indexOf(match), false);
    } else return;
    event.preventDefault();
  };

  return (
    <Card
      className={cn(
        "lafke-transfer__panel flex flex-1 flex-col min-w-0 p-0 overflow-hidden border-lafke-line-strong contrast-more:border-lafke-control-line group-data-disabled/field:border-lafke-line group-data-disabled/field:bg-lafke-surface-disabled group-data-disabled/field:text-lafke-disabled",
        // An error is about what was chosen, so only that side is marked.
        removes && "group-data-invalid/field:border-lafke-danger",
      )}
    >
      <div className="lafke-transfer__header flex items-baseline justify-between gap-2 py-2 px-3 border-0 border-b border-solid border-lafke-line">
        <span id={`${base}-title`} className="lafke-transfer__title text-sm font-medium">
          {title}
        </span>
        <span className="lafke-transfer__count text-lafke-muted text-xs tabular-nums whitespace-nowrap group-data-disabled/field:text-lafke-disabled">
          {selected.length
            ? `${selected.length} of ${visible.length} selected`
            : `${visible.length} ${visible.length === 1 ? "item" : "items"}`}
        </span>
      </div>
      {searchable ? (
        <div className="lafke-transfer__search p-2 pb-0">
          <SearchField
            // The error is about what was chosen, not about the search.
            className="group-data-invalid/field:border-lafke-line-strong group-data-invalid/field:focus-within:outline-lafke-focus"
            aria-label={`Search ${title}`}
            placeholder="Search…"
            value={list.query}
            disabled={disabled}
            onChange={(event) => list.setQuery(event.target.value)}
            // Enter would otherwise submit the surrounding form.
            onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
          />
        </div>
      ) : null}
      <div className="lafke-transfer__body relative">
        <ul
          // The ring belongs to the option at the cursor. An empty list has none, so it takes it.
          className="lafke-transfer__list box-border h-60 m-0 p-1 overflow-y-auto list-none rounded-md outline-none data-empty:focus-visible:outline-2 data-empty:focus-visible:outline-solid data-empty:focus-visible:outline-lafke-focus data-empty:focus-visible:-outline-offset-2 group/list"
          data-empty={visible.length ? undefined : ""}
          role="listbox"
          aria-multiselectable="true"
          aria-labelledby={`${base}-title`}
          aria-activedescendant={activeIndex < 0 ? undefined : optionId(activeIndex)}
          aria-invalid={(removes && field.invalid) || undefined}
          aria-required={required || undefined}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={onKeyDown}
        >
          {visible.map((item, index) => {
            const checked = picked.has(item.value) && !item.disabled;
            return (
              <li
                key={item.value}
                id={optionId(index)}
                className="lafke-transfer__option flex items-start gap-2 box-border py-1.5 pointer-coarse:py-3 px-2 rounded-md text-sm cursor-pointer select-none not-aria-selected:not-aria-disabled:hover:bg-lafke-surface-hover aria-selected:bg-lafke-surface-selected aria-disabled:text-lafke-disabled aria-disabled:cursor-not-allowed group-focus-visible/list:data-active:outline-2 group-focus-visible/list:data-active:outline-solid group-focus-visible/list:data-active:outline-lafke-focus group-focus-visible/list:data-active:-outline-offset-2 group/option"
                role="option"
                aria-selected={checked}
                aria-disabled={disabled || item.disabled || undefined}
                data-active={index === activeIndex ? "" : undefined}
                onClick={(event) => click(item, event.shiftKey)}
              >
                <span
                  className={cn(checkboxClasses, "lafke-transfer__check mt-0.5")}
                  data-checked={checked ? "" : undefined}
                  data-unchecked={checked ? undefined : ""}
                  data-disabled={disabled || item.disabled ? "" : undefined}
                  aria-hidden="true"
                >
                  {checked ? <Check size={12} strokeWidth={2.5} /> : null}
                </span>
                <span className="lafke-transfer__text min-w-0 break-words">
                  {item.label}
                  {item.description ? (
                    <span className="lafke-transfer__description block text-lafke-muted text-xs group-aria-disabled/option:text-lafke-disabled">
                      {item.description}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
        {visible.length ? null : (
          <EmptyState
            className="lafke-transfer__empty absolute inset-0 justify-center py-0 px-3 pointer-events-none group-data-disabled/field:text-lafke-disabled"
            icon={list.query.trim() ? <SearchX size={24} strokeWidth={1.5} /> : undefined}
            title={list.query.trim() ? "No matches" : "No items"}
          />
        )}
      </div>
    </Card>
  );
}

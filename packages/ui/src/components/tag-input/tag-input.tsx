import { X } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "../../utils/cn";
import { RequiredGuard, useFormReset } from "../../utils/form";
import { controlClasses, controlInputClasses } from "../../utils/slots";
import { Field, type FieldProps } from "../field";

export interface TagInputProps extends Omit<FieldProps, "children"> {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  placeholder?: string;
  /** Submit each committed tag under this name. */
  name?: string;
  removeLabel?: (tag: string) => string;
}

/** Free-form tags. Use MultiSelect when values must come from a list. */
export function TagInput({
  value,
  defaultValue = [],
  onValueChange,
  name,
  placeholder = "Add a tag…",
  removeLabel = (tag) => `Remove ${tag}`,
  ...field
}: TagInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const tags = value ?? internal;

  useFormReset(input, () => {
    setInternal(defaultValue);
    setDraft("");
  });

  function update(next: string[]) {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  function commit(text: string) {
    const next = [...tags];
    for (const part of text.split(/[,，\r\n]+/)) {
      const tag = part.trim();
      if (tag && !next.includes(tag)) next.push(tag);
    }
    if (next.length !== tags.length) update(next);
    setDraft("");
  }

  function remove(index: number) {
    update(tags.filter((_, i) => i !== index));
    input.current?.focus();
  }

  return (
    <Field {...field}>
      {({ id, describedBy, invalid }) => (
        <div
          className={cn(
            controlClasses,
            "lafke-tag-input relative flex-wrap gap-1.5 cursor-text",
            tags.length > 0 && "py-1",
          )}
          onClick={(event) => {
            if (event.target === event.currentTarget) input.current?.focus();
          }}
        >
          {tags.map((tag, index) => (
            <span
              key={index}
              className="lafke-tag-input__tag inline-flex max-w-full items-center gap-2 min-h-6 pl-2.5 pr-2 box-border rounded-sm bg-lafke-surface-muted text-lafke-default text-xs group-data-disabled/field:text-lafke-disabled"
            >
              <span className="lafke-tag-input__text min-w-0 wrap-anywhere">{tag}</span>
              {name && <input type="hidden" name={name} value={tag} disabled={field.disabled} />}
              <button
                type="button"
                aria-label={removeLabel(tag)}
                disabled={field.disabled}
                className="lafke-tag-input__remove inline-flex flex-none items-center justify-center size-5 p-0 border-0 rounded-xs bg-transparent text-inherit cursor-pointer enabled:hover:bg-lafke-line focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus disabled:cursor-not-allowed"
                onClick={() => remove(index)}
              >
                <X size={12} aria-hidden="true" />
              </button>
            </span>
          ))}
          <input
            ref={input}
            id={id}
            className={cn(
              controlInputClasses,
              "lafke-tag-input__input",
              tags.length > 0 && "min-w-15 h-6",
            )}
            disabled={field.disabled}
            aria-required={field.required || undefined}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            placeholder={tags.length ? "" : placeholder}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            // Leaving the box keeps what was typed, instead of dropping it on save.
            onBlur={(event) => {
              // Switching window also blurs, and the word may not be finished.
              if (draft && document.activeElement !== event.target) commit(draft);
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || event.keyCode === 229) return;
              if (event.key === "Backspace" && !draft && tags.length) {
                event.preventDefault();
                remove(tags.length - 1);
              } else if (
                (event.key === "Enter" && draft) ||
                event.key === "," ||
                event.key === "，"
              ) {
                event.preventDefault();
                commit(draft);
              }
            }}
            onPaste={(event) => {
              const text = event.clipboardData.getData("text/plain");
              if (!/[,，\r\n]/.test(text)) return;
              event.preventDefault();
              const { selectionStart, selectionEnd } = event.currentTarget;
              commit(
                draft.slice(0, selectionStart ?? draft.length) +
                  text +
                  draft.slice(selectionEnd ?? draft.length),
              );
            }}
          />
          {/* Not on the text box: a draft that is not yet a tag would satisfy it. */}
          {field.required && (
            <RequiredGuard
              empty={!tags.length}
              disabled={field.disabled}
              onFocus={() => input.current?.focus()}
            />
          )}
        </div>
      )}
    </Field>
  );
}

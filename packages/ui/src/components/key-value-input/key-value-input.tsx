import { Plus, Trash2 } from "lucide-react";
import { useState, useRef, useLayoutEffect, type ReactNode } from "react";
import { Button } from "../button";
import { IconButton } from "../icon-button";
import { TextField } from "../text-field";
import { cn } from "../../utils/cn";
export interface KeyValuePair {
  key: string;
  value: string;
}
export interface KeyValueInputProps {
  label: ReactNode;
  value?: KeyValuePair[];
  defaultValue?: KeyValuePair[];
  onValueChange?: (value: KeyValuePair[]) => void;
  disabled?: boolean;
  className?: string;
  addLabel?: string;
  keyLabel?: string;
  valueLabel?: string;
}
export function KeyValueInput({
  label,
  value,
  defaultValue = [{ key: "", value: "" }],
  onValueChange,
  disabled,
  className,
  addLabel = "Add pair",
  keyLabel = "Key",
  valueLabel = "Value",
}: KeyValueInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const rows = value ?? internal;
  const root = useRef<HTMLFieldSetElement>(null);
  const focusIndex = useRef<number | null>(null);
  useLayoutEffect(() => {
    const i = focusIndex.current;
    if (i === null) return;
    focusIndex.current = null;
    const field = root.current?.querySelectorAll<HTMLInputElement>(".lafke-pairs__key input")[i];
    const button = root.current?.querySelector<HTMLButtonElement>(".lafke-pairs__add");
    (field ?? button)?.focus();
  }, [rows.length]);
  function update(next: KeyValuePair[], focus?: number) {
    if (focus !== undefined) focusIndex.current = focus;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }
  return (
    <fieldset
      ref={root}
      disabled={disabled}
      className={cn(
        "lafke-pairs @container m-0 min-w-0 p-0 border-0 font-lafke-sans text-sm text-lafke-default",
        className,
      )}
    >
      <legend className="lafke-pairs__legend mb-3 p-0 font-medium">{label}</legend>
      {rows.map((row, i) => (
        <div
          key={i}
          className="lafke-pairs__row grid grid-cols-[minmax(0,1fr)_auto] @md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2 mb-3"
        >
          <TextField
            label={keyLabel + " " + (i + 1)}
            className="lafke-pairs__key min-w-0 col-span-2 @md:col-span-1"
            disabled={disabled}
            value={row.key}
            onChange={(e) =>
              update(rows.map((r, j) => (i === j ? { ...r, key: e.target.value } : r)))
            }
          />
          <TextField
            label={valueLabel + " " + (i + 1)}
            className="lafke-pairs__value min-w-0"
            disabled={disabled}
            value={row.value}
            onChange={(e) =>
              update(rows.map((r, j) => (i === j ? { ...r, value: e.target.value } : r)))
            }
          />
          <IconButton
            tone="secondary"
            disabled={disabled}
            aria-label={`Remove pair ${i + 1}`}
            onClick={() =>
              update(
                rows.filter((_, j) => j !== i),
                Math.min(i, rows.length - 2),
              )
            }
          >
            <Trash2 size={16} aria-hidden="true" />
          </IconButton>
        </div>
      ))}
      <Button
        className="lafke-pairs__add gap-2"
        disabled={disabled}
        size="small"
        tone="secondary"
        onClick={() => update([...rows, { key: "", value: "" }], rows.length)}
      >
        <Plus size={14} aria-hidden="true" />
        {addLabel}
      </Button>
    </fieldset>
  );
}

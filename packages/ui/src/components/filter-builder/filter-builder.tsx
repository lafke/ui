import { useLayoutEffect, useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Select, type Option } from "../select";
import { TextField } from "../text-field";
import { Button } from "../button";
import { IconButton } from "../icon-button";
import { cn } from "../../utils/cn";

export interface FilterField extends Option {
  options?: Option[];
}
export interface FilterRule {
  field: string;
  operator: "is" | "isNot" | "contains";
  value: string;
}
export interface FilterValue {
  match: "all" | "any";
  rules: FilterRule[];
}
export interface FilterBuilderProps {
  fields: FilterField[];
  value?: FilterValue;
  defaultValue?: FilterValue;
  onValueChange?: (value: FilterValue) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}
const matches = [
  { value: "all", label: "All conditions" },
  { value: "any", label: "Any condition" },
];
const equality = [
  { value: "is", label: "Is" },
  { value: "isNot", label: "Is not" },
];
const textOperators = [...equality, { value: "contains", label: "Contains" }];
export function FilterBuilder({
  fields,
  value,
  defaultValue = { match: "all", rules: [] },
  onValueChange,
  disabled,
  label = "Filters",
  className,
}: FilterBuilderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const root = useRef<HTMLFieldSetElement>(null);
  const focusRule = useRef<number | null>(null);
  // Adding starts on the new condition, and removing does not leave the focus on nothing.
  useLayoutEffect(() => {
    const index = focusRule.current;
    if (index === null) return;
    focusRule.current = null;
    const rule = root.current?.querySelectorAll(".lafke-filters__rule")[index];
    (
      rule?.querySelector<HTMLElement>('[role="combobox"]') ??
      root.current?.querySelector<HTMLElement>(".lafke-filters__add")
    )?.focus();
  }, [current.rules.length]);
  function update(next: FilterValue) {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }
  function updateRules(rules: FilterRule[]) {
    update({ ...current, rules });
  }
  function edit(index: number, change: Partial<FilterRule>) {
    updateRules(current.rules.map((rule, i) => (i === index ? { ...rule, ...change } : rule)));
  }
  const first = fields[0];
  return (
    <fieldset
      ref={root}
      disabled={disabled}
      className={cn(
        "lafke-filters @container min-w-0 p-0 m-0 border-0 text-lafke-default font-lafke-sans text-sm",
        className,
      )}
    >
      <legend className="lafke-filters__legend p-0 mb-3 font-medium">{label}</legend>
      <Select
        label="Match"
        className="max-w-60"
        options={matches}
        value={current.match}
        disabled={disabled}
        onValueChange={(match) => {
          if (match === "any" || match === "all") update({ ...current, match });
        }}
      />
      {current.rules.map((rule, i) => {
        const field = fields.find((option) => option.value === rule.field);
        const inputProps = {
          label: "Value " + (i + 1),
          disabled,
          value: rule.value,
          className: "min-w-0",
        };
        return (
          <div
            key={i}
            className="lafke-filters__rule grid grid-cols-[minmax(0,1fr)_auto] @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)_auto] gap-2 items-end mt-4"
          >
            <Select
              label={"Field " + (i + 1)}
              className="min-w-0 col-span-2 @2xl:col-span-1"
              options={fields}
              value={rule.field}
              disabled={disabled}
              onValueChange={(next) => {
                if (next !== null) edit(i, { field: next, operator: "is", value: "" });
              }}
            />
            <Select
              label={"Operator " + (i + 1)}
              className="min-w-0 col-span-2 @2xl:col-span-1"
              options={field?.options ? equality : textOperators}
              value={rule.operator}
              disabled={disabled}
              onValueChange={(operator) => {
                if (operator === "is" || operator === "isNot" || operator === "contains")
                  edit(i, { operator });
              }}
            />
            {field?.options ? (
              <Select
                {...inputProps}
                options={field.options}
                value={rule.value || null}
                onValueChange={(next) => edit(i, { value: next ?? "" })}
              />
            ) : (
              <TextField {...inputProps} onChange={(e) => edit(i, { value: e.target.value })} />
            )}
            <IconButton
              tone="secondary"
              disabled={disabled}
              aria-label={"Remove condition " + (i + 1)}
              onClick={() => {
                focusRule.current = Math.min(i, current.rules.length - 2);
                updateRules(current.rules.filter((_, j) => i !== j));
              }}
            >
              <Trash2 size={16} aria-hidden="true" />
            </IconButton>
          </div>
        );
      })}
      <Button
        size="small"
        tone="secondary"
        className="lafke-filters__add mt-4 gap-2"
        disabled={disabled || !first}
        onClick={() => {
          if (!first) return;
          focusRule.current = current.rules.length;
          updateRules([...current.rules, { field: first.value, operator: "is", value: "" }]);
        }}
      >
        <Plus size={14} aria-hidden="true" />
        Add condition
      </Button>
    </fieldset>
  );
}

import { Check, Minus } from "lucide-react";
import { memo } from "react";

interface TableCheckProps {
  id: string;
  label: string;
  checked: boolean;
  /** Some of what it stands for is checked, but not all. */
  mixed?: boolean;
  disabled?: boolean;
  onCheck: (id: string, checked: boolean) => void;
}

/**
 * The checkbox of a row or of the header. A table can hold thousands, so this is a native input,
 * which costs a small part of what `Checkbox` does, and it renders only when its props change.
 */
export const TableCheck = memo(function TableCheck({
  id,
  label,
  checked,
  mixed = false,
  disabled,
  onCheck,
}: TableCheckProps) {
  const Icon = mixed ? Minus : Check;
  return (
    // The hit area reaches past the box to the sides of its cell, but stays inside the row.
    <label className="lafke-table__check relative inline-flex items-center align-middle min-h-6 cursor-pointer has-disabled:cursor-not-allowed before:absolute before:-inset-x-3 before:-inset-y-2 pointer-coarse:before:-inset-y-2.5 before:content-['']">
      <input
        ref={(node) => {
          if (node) node.indeterminate = mixed;
        }}
        type="checkbox"
        // In no form, so that a reset leaves it alone and Enter submits nothing.
        form=""
        className="lafke-table__box relative appearance-none box-border size-4 m-0 p-0 border border-solid border-lafke-line-strong contrast-more:border-lafke-control-line rounded-sm bg-lafke-surface [cursor:inherit] not-checked:not-indeterminate:enabled:hover:bg-lafke-surface-hover checked:border-lafke-primary checked:bg-lafke-primary indeterminate:border-lafke-primary indeterminate:bg-lafke-primary disabled:border-lafke-line disabled:bg-lafke-surface-disabled disabled:checked:border-lafke-disabled disabled:checked:bg-lafke-disabled focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(event) => {
          // The click cleared it, and nothing renders again if the change is not taken.
          event.currentTarget.indeterminate = mixed;
          onCheck(id, event.currentTarget.checked);
        }}
      />
      {checked || mixed ? (
        <span className="lafke-table__mark pointer-events-none absolute inset-0 flex items-center justify-center text-lafke-on-primary">
          <Icon size={12} strokeWidth={2.5} aria-hidden="true" />
        </span>
      ) : null}
    </label>
  );
});

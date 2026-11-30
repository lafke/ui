import { ArrowDown, ArrowRight } from "lucide-react";
import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./version-change.css";

export interface VersionChangeProps extends HTMLAttributes<HTMLSpanElement> {
  /** The affected version. Leave it out to show only the version to move to. */
  from?: string;
  /** The version to move to, such as the first fixed one. */
  to: string;
}

/**
 * `4.17.20 → 4.17.21` for an update, or `4.17.21 ↓` for the version a finding is fixed in.
 * Screen readers get "from 4.17.20 to 4.17.21" instead of the arrow.
 */
export function VersionChange({ from, to, className, ...props }: VersionChangeProps) {
  return (
    <span
      className={cx("lafke-version", className)}
      data-variant={from ? "change" : "fix"}
      {...props}
    >
      {/* One sentence for screen readers, and the visible parts hidden from them, so nothing is
          read twice. */}
      <span className="lafke-version__sr">{from ? `from ${from} to ${to}` : `fixed in ${to}`}</span>
      <span className="lafke-version__visual" aria-hidden="true">
        {from ? (
          <>
            <span className="lafke-version__from">{from}</span>
            <ArrowRight size={14} />
            <span className="lafke-version__to">{to}</span>
          </>
        ) : (
          <>
            <span className="lafke-version__to">{to}</span>
            <ArrowDown size={14} />
          </>
        )}
      </span>
    </span>
  );
}

import { Separator as BaseSeparator } from "@base-ui/react/separator";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./separator.css";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** Text in the middle of a horizontal separator, such as "OR". */
  label?: ReactNode;
  className?: string;
}

export function Separator({ orientation = "horizontal", label, className }: SeparatorProps) {
  if (label && orientation === "horizontal") {
    return (
      <div className={cx("lafke-separator-label", className)}>
        <BaseSeparator className="lafke-separator" />
        <span className="lafke-separator-label__text">{label}</span>
        <BaseSeparator className="lafke-separator" />
      </div>
    );
  }
  return <BaseSeparator orientation={orientation} className={cx("lafke-separator", className)} />;
}

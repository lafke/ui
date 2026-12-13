import { Separator as BaseSeparator } from "@base-ui/react/separator";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

const separatorClasses =
  "lafke-separator flex-none bg-lafke-line data-[orientation=horizontal]:w-full data-[orientation=horizontal]:h-px data-[orientation=vertical]:self-stretch data-[orientation=vertical]:w-px data-[orientation=vertical]:min-h-[1em]";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** Text in the middle of a horizontal separator, such as "OR". */
  label?: ReactNode;
  className?: string;
}

export function Separator({ orientation = "horizontal", label, className }: SeparatorProps) {
  if (label && orientation === "horizontal") {
    return (
      <div
        className={cn(
          "lafke-separator-label flex w-full items-center gap-3 text-lafke-muted font-lafke-sans font-normal text-xs [&>.lafke-separator]:flex-1 [&>.lafke-separator]:w-auto [&>.lafke-separator]:min-w-0",
          className,
        )}
      >
        <BaseSeparator className={separatorClasses} />
        <span className="lafke-separator-label__text">{label}</span>
        <BaseSeparator className={separatorClasses} />
      </div>
    );
  }
  return <BaseSeparator orientation={orientation} className={cn(separatorClasses, className)} />;
}

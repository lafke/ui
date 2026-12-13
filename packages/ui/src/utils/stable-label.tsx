import type { ReactNode } from "react";
import { cn } from "./cn";

// Measure both weights in the same grid cell. Never mount a consumer component twice.
export function StableLabel({ children, active }: { children: ReactNode; active: boolean }) {
  if (typeof children !== "string" && typeof children !== "number") {
    // Emphasize opaque content without changing its glyph advances or duplicating IDs.
    return (
      <span
        className={cn(
          "lafke-label__rich inline-flex items-center gap-1.5 font-normal",
          active && "[-webkit-text-stroke:0.02em]",
        )}
      >
        {children}
      </span>
    );
  }
  return (
    <span className="lafke-label grid min-w-0">
      <span
        className={cn(
          "lafke-label__text col-start-1 row-start-1 truncate",
          active ? "font-medium" : "font-normal",
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        data-label={children}
        className={cn(
          "lafke-label__measure invisible col-start-1 row-start-1 truncate select-none after:content-[attr(data-label)]",
          active ? "font-normal" : "font-medium",
        )}
      />
    </span>
  );
}

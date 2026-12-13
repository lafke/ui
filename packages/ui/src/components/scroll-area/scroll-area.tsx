import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface ScrollAreaProps {
  orientation?: "vertical" | "horizontal";
  children: ReactNode;
  className?: string;
}

export function ScrollArea({ orientation = "vertical", children, className }: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root
      className={cn(
        "lafke-scroll-area relative overflow-hidden box-border h-[200px] border border-solid border-lafke-line rounded-lg bg-lafke-surface text-lafke-muted font-lafke-sans group/scroll",
        className,
      )}
    >
      <BaseScrollArea.Viewport className="lafke-scroll-area__viewport box-border size-full py-3 px-4 rounded-[inherit] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2">
        <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar
        orientation={orientation}
        className="lafke-scroll-area__scrollbar flex m-1 rounded-sm bg-lafke-brand-50 opacity-0 transition-opacity motion-reduce:transition-none duration-150 ease-in-out data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:h-1.5 group/bar group-hover/scroll:opacity-100 data-scrolling:opacity-100"
      >
        <BaseScrollArea.Thumb className="lafke-scroll-area__thumb rounded-sm bg-lafke-line group-data-[orientation=vertical]/bar:w-full group-data-[orientation=horizontal]/bar:h-full" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  );
}

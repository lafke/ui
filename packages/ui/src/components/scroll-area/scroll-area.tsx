import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./scroll-area.css";

export interface ScrollAreaProps {
  orientation?: "vertical" | "horizontal";
  children: ReactNode;
  className?: string;
}

export function ScrollArea({ orientation = "vertical", children, className }: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root className={cx("lafke-scroll-area", className)}>
      <BaseScrollArea.Viewport className="lafke-scroll-area__viewport">
        <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar orientation={orientation} className="lafke-scroll-area__scrollbar">
        <BaseScrollArea.Thumb className="lafke-scroll-area__thumb" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  );
}

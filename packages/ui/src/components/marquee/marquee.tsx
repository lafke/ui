import { useEffect, useRef, type FocusEvent, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";

export type MarqueeOrientation = "horizontal" | "vertical";

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Mounted twice to close the loop, so pass presentational content only: no ids, and nothing
   * that fetches, tracks, plays, takes input or keeps state.
   */
  children?: ReactNode;
  /** The accessible name of the scrolling content. */
  "aria-label": string;
  orientation?: MarqueeOrientation;
  /** Scroll right or down instead of left or up. */
  reverse?: boolean;
  /** Seconds for one full pass. */
  duration?: number;
  /** Stops the motion, for a page that offers its own control. */
  paused?: boolean;
}

const focusable =
  "a[href],area[href],button,input,select,textarea,summary,iframe,[tabindex],[contenteditable]";

// Each copy moves by its own length, so the second one lands where the first began.
const copyClasses =
  "lafke-marquee__copy flex flex-none justify-around items-center box-border group-data-paused/marquee:[animation-play-state:paused] group-hover/viewport:[animation-play-state:paused] group-data-reverse/marquee:[animation-direction:reverse] group-has-focus-visible/viewport:animate-none group-has-focus-visible/viewport:px-1 motion-reduce:animate-none";

const orientations = {
  horizontal: {
    root: "",
    viewport: "py-1 mask-x-from-80% rtl:flex-row-reverse",
    // Without motion, every item is laid out instead of scrolled.
    copy: "min-w-full gap-8 pe-8 animate-lafke-marquee-x motion-reduce:flex-wrap motion-reduce:justify-start motion-reduce:shrink motion-reduce:gap-y-3 motion-reduce:pe-0",
  },
  vertical: {
    root: "h-48 motion-reduce:h-auto",
    viewport: "flex-col px-1 mask-y-from-80%",
    copy: "flex-col min-h-full gap-3 pb-3 animate-lafke-marquee-y group-has-focus-visible/viewport:py-1",
  },
} satisfies Record<MarqueeOrientation, Record<"root" | "viewport" | "copy", string>>;

export function Marquee({
  orientation = "horizontal",
  reverse = false,
  duration = 30,
  paused = false,
  className,
  children,
  ...props
}: MarqueeProps) {
  const classes = orientations[orientation];
  const second = useRef<HTMLDivElement>(null);

  // The second copy must take clicks, since it is on screen as often as the first, so it cannot
  // be inert. It only leaves the tab order.
  useEffect(() => {
    second.current?.querySelectorAll<HTMLElement>(focusable).forEach((element) => {
      element.tabIndex = -1;
    });
  });

  // Keyboard focus lays the content out to be scrolled. Browsers leave a partly visible
  // item where it is, so bring the whole of it into view, and start over when focus leaves.
  function reveal(event: FocusEvent<HTMLDivElement>) {
    if (event.target.matches(":focus-visible"))
      event.target.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }
  function resetScroll(event: FocusEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    event.currentTarget.scrollLeft = 0;
    event.currentTarget.scrollTop = 0;
  }

  return (
    <div
      role="group"
      className={cn(
        "lafke-marquee group/marquee flex text-lafke-default font-lafke-sans",
        classes.root,
        className,
      )}
      data-orientation={orientation}
      data-paused={paused ? "" : undefined}
      data-reverse={reverse ? "" : undefined}
      {...props}
    >
      <div
        className={cn(
          "lafke-marquee__viewport group/viewport flex flex-1 box-border min-w-0 overflow-hidden scroll-p-1 has-focus-visible:overflow-auto has-focus-visible:mask-none motion-reduce:mask-none",
          classes.viewport,
        )}
        onFocus={reveal}
        onBlur={resetScroll}
      >
        <div
          className={cn(copyClasses, classes.copy)}
          style={{ animationDuration: `${duration}s` }}
        >
          {children}
        </div>
        {/* A second copy closes the loop. It is hidden from readers and the keyboard. */}
        <div
          ref={second}
          className={cn(
            copyClasses,
            classes.copy,
            "group-has-focus-visible/viewport:hidden motion-reduce:hidden",
          )}
          style={{ animationDuration: `${duration}s` }}
          aria-hidden="true"
          // A click must not leave the focus on something that is hidden from readers.
          onMouseDown={(event) => {
            if ((event.target as Element).closest(focusable)) event.preventDefault();
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

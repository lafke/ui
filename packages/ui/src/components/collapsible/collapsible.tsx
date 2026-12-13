import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";

export type CollapsibleVariant = "default" | "plain";

export interface CollapsibleProps extends Omit<
  ComponentProps<typeof BaseCollapsible.Root>,
  "title" | "children" | "className"
> {
  /** The text of the button that shows and hides the content. */
  title: ReactNode;
  children: ReactNode;
  /** `default` is a bordered card. `plain` is a line of text, for details inside other content. */
  variant?: CollapsibleVariant;
  /** Keeps closed content in the page, so what is typed into it stays and is submitted. */
  keepMounted?: boolean;
  className?: string;
}

const variants = {
  default: {
    root: "overflow-hidden rounded-md border border-solid border-lafke-line bg-lafke-surface",
    trigger:
      "justify-between gap-3 w-full min-h-11 px-5 rounded-md focus-visible:-outline-offset-2 not-data-disabled:hover:bg-lafke-surface-hover",
    panel: "",
    content: "pt-0 pb-5 px-5 text-lafke-muted",
  },
  plain: {
    root: "",
    trigger:
      "gap-1.5 min-h-7 px-0 rounded-sm focus-visible:outline-offset-2 not-data-disabled:hover:text-lafke-primary",
    // Room for a focus ring at the edge of the content, which the panel would otherwise clip.
    panel: "-mx-1",
    content: "py-2 px-1",
  },
} satisfies Record<CollapsibleVariant, Record<"root" | "trigger" | "panel" | "content", string>>;

/** A button that shows and hides one piece of content. Use Accordion for a list of them. */
export function Collapsible({
  title,
  children,
  variant = "default",
  keepMounted,
  className,
  ...props
}: CollapsibleProps) {
  const classes = variants[variant];
  const Chevron = variant === "plain" ? ChevronRight : ChevronDown;
  return (
    <BaseCollapsible.Root
      className={cn(
        "lafke-collapsible font-lafke-sans text-lafke-default group/collapsible",
        classes.root,
        className,
      )}
      data-variant={variant}
      {...props}
    >
      <BaseCollapsible.Trigger
        className={cn(
          "lafke-collapsible__trigger group/trigger flex items-center box-border py-0 border-0 bg-transparent text-lafke-default font-lafke-sans font-medium text-sm text-left cursor-pointer transition-[background-color,color] duration-150 ease-in-out",
          "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus",
          "data-disabled:text-lafke-disabled data-disabled:cursor-not-allowed",
          classes.trigger,
        )}
      >
        <Chevron
          className={cn(
            "lafke-collapsible__chevron flex-none text-lafke-muted transition-[rotate] duration-150 ease-in-out motion-reduce:transition-none group-data-disabled/trigger:text-lafke-disabled",
            variant === "plain"
              ? "group-data-panel-open/trigger:rotate-90"
              : "order-last group-data-panel-open/trigger:rotate-180",
          )}
          size={16}
          aria-hidden="true"
        />
        <span className="lafke-collapsible__title">{title}</span>
      </BaseCollapsible.Trigger>
      <BaseCollapsible.Panel
        keepMounted={keepMounted}
        className={cn(
          "lafke-collapsible__panel overflow-hidden h-(--collapsible-panel-height) data-starting-style:h-0 data-ending-style:h-0 transition-[height] motion-reduce:transition-none duration-150 ease-in-out",
          classes.panel,
        )}
      >
        <div className={cn("lafke-collapsible__content text-sm", classes.content)}>{children}</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}

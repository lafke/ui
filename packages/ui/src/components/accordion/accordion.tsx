import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../utils/cn";

export type AccordionVariant = "default" | "minimal";
export type AccordionSize = "small" | "medium" | "large";

const toggleIcon =
  "absolute inset-0 transition-[scale,rotate,opacity] duration-200 ease-out motion-reduce:transition-none";

const sizes = {
  small: { title: "text-sm", body: "text-sm" },
  medium: { title: "text-base", body: "text-sm" },
  large: { title: "text-lg lg:text-xl", body: "text-base" },
} satisfies Record<AccordionSize, { title: string; body: string }>;

const AccordionContext = createContext<{ variant: AccordionVariant; size: AccordionSize }>({
  variant: "default",
  size: "small",
});

export interface AccordionProps extends Omit<
  ComponentProps<typeof BaseAccordion.Root>,
  "className"
> {
  /**
   * `default` is a stack of cards with a chevron. `minimal` has no cards, larger text and a
   * plus/minus icon, as on the Lafke website.
   */
  variant?: AccordionVariant;
  /** Draws a border around each item. Defaults to true for `default`, and is always false for `minimal`. */
  bordered?: boolean;
  /**
   * Text size of the titles and the content. Defaults to `small` for `default` and `medium`
   * for `minimal`. `large` matches the FAQ on the Lafke website.
   */
  size?: AccordionSize;
  /** Lets several items stay open at once. Otherwise opening one closes the others. */
  multiple?: boolean;
  className?: string;
}

export function Accordion({
  variant = "default",
  bordered = true,
  size = variant === "minimal" ? "medium" : "small",
  multiple = false,
  className,
  ...props
}: AccordionProps) {
  return (
    <AccordionContext.Provider value={{ variant, size }}>
      <BaseAccordion.Root
        multiple={multiple}
        className={cn(
          "lafke-accordion flex flex-col gap-3 font-lafke-sans data-[variant=minimal]:gap-2 group/accordion",
          className,
        )}
        data-variant={variant}
        data-size={size}
        data-bordered={bordered && variant === "default" ? "" : undefined}
        {...props}
      />
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps extends Omit<
  ComponentProps<typeof BaseAccordion.Item>,
  "children" | "title" | "className"
> {
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

export function AccordionItem({ title, children, className, ...props }: AccordionItemProps) {
  const { variant, size } = useContext(AccordionContext);
  return (
    <BaseAccordion.Item
      className={cn(
        "lafke-accordion__item overflow-hidden rounded-lg bg-lafke-surface group/section group-data-bordered/accordion:border group-data-bordered/accordion:border-solid group-data-bordered/accordion:border-lafke-line",
        variant === "minimal" && "rounded-none",
        className,
      )}
      {...props}
    >
      <BaseAccordion.Header className="lafke-accordion__header m-0">
        <BaseAccordion.Trigger
          className={cn(
            "lafke-accordion__trigger group/trigger flex items-center justify-between gap-3 box-border w-full min-h-14 py-0 px-5 border-0 rounded-lg bg-transparent text-lafke-default font-lafke-sans font-medium",
            "text-left cursor-pointer transition-[background-color] duration-150 ease-in-out",
            "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2",
            "group-data-disabled/section:text-lafke-disabled group-data-disabled/section:cursor-not-allowed",
            sizes[size].title,
            variant === "minimal"
              ? "rounded-none min-h-0 gap-5 py-3.5 px-0 focus-visible:outline-offset-2 focus-visible:rounded-sm"
              : "not-data-disabled:hover:bg-lafke-brand-50",
          )}
        >
          <span className="lafke-accordion__title flex-1">{title}</span>
          {variant === "minimal" ? (
            <span
              className="lafke-accordion__toggle relative flex-none size-5 text-lafke-primary"
              aria-hidden="true"
            >
              <Plus
                size={20}
                className={cn(
                  "lafke-accordion__plus",
                  toggleIcon,
                  "group-data-panel-open/trigger:scale-50 group-data-panel-open/trigger:rotate-90 group-data-panel-open/trigger:opacity-0",
                )}
              />
              <Minus
                size={20}
                className={cn(
                  "lafke-accordion__minus",
                  toggleIcon,
                  "opacity-0 scale-50 -rotate-90 group-data-panel-open/trigger:scale-100 group-data-panel-open/trigger:rotate-0 group-data-panel-open/trigger:opacity-100",
                )}
              />
            </span>
          ) : (
            <ChevronDown
              className="lafke-accordion__chevron flex-none text-lafke-primary transition-[rotate] group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none duration-150 ease-in-out group-data-disabled/section:text-lafke-disabled"
              size={16}
              aria-hidden="true"
            />
          )}
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel className="lafke-accordion__panel overflow-hidden h-(--accordion-panel-height) data-starting-style:h-0 data-ending-style:h-0 transition-[height] motion-reduce:transition-none duration-150 ease-in-out">
        <div
          className={cn(
            "lafke-accordion__content pt-0 pb-5 px-5 text-lafke-muted",
            sizes[size].body,
            variant === "minimal" && "px-0 pb-6 text-lafke-brand-900",
          )}
        >
          {children}
        </div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  );
}

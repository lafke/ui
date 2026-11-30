import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./accordion.css";

export type AccordionVariant = "default" | "minimal";
export type AccordionSize = "small" | "medium" | "large";

const VariantContext = createContext<AccordionVariant>("default");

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
  size,
  multiple = false,
  className,
  ...props
}: AccordionProps) {
  return (
    <VariantContext.Provider value={variant}>
      <BaseAccordion.Root
        multiple={multiple}
        className={cx("lafke-accordion", className)}
        data-variant={variant}
        data-size={size ?? (variant === "minimal" ? "medium" : "small")}
        data-bordered={bordered && variant === "default" ? "" : undefined}
        {...props}
      />
    </VariantContext.Provider>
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
  const variant = useContext(VariantContext);
  return (
    <BaseAccordion.Item className={cx("lafke-accordion__item", className)} {...props}>
      <BaseAccordion.Header className="lafke-accordion__header">
        <BaseAccordion.Trigger className="lafke-accordion__trigger">
          <span className="lafke-accordion__title">{title}</span>
          {variant === "minimal" ? (
            <span className="lafke-accordion__toggle" aria-hidden="true">
              <Plus size={20} className="lafke-accordion__plus" />
              <Minus size={20} className="lafke-accordion__minus" />
            </span>
          ) : (
            <ChevronDown className="lafke-accordion__chevron" size={16} aria-hidden="true" />
          )}
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel className="lafke-accordion__panel">
        <div className="lafke-accordion__content">{children}</div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  );
}

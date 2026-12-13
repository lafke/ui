import { popupMotion, popupPositionerClasses } from "../../utils/slots";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cn } from "../../utils/cn";

const menuItemClasses =
  "lafke-menu__item flex items-center gap-2 box-border min-h-8 pointer-coarse:min-h-11 py-0 px-2 rounded-sm text-lafke-default text-sm cursor-pointer outline-none data-[highlighted]:bg-lafke-surface-hover data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed data-[danger]:text-lafke-danger";

type WithClass<T extends { className?: unknown }> = Omit<T, "className"> & { className?: string };

export interface DropdownMenuProps {
  /** The element that opens the menu. It must accept a ref and props. */
  trigger: ReactElement;
  /** Small heading at the top. */
  label?: ReactNode;
  /** Small hint at the bottom. */
  footer?: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

export function DropdownMenu({
  trigger,
  label,
  footer,
  children,
  side = "bottom",
  align = "start",
}: DropdownMenuProps) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner
          side={side}
          align={align}
          sideOffset={6}
          className={popupPositionerClasses}
        >
          <BaseMenu.Popup
            className={cn(
              "lafke-menu box-border min-w-[260px] p-2 border border-solid border-lafke-line rounded-md bg-lafke-surface shadow-(--lafke-shadow-lg) font-lafke-sans outline-none",
              popupMotion,
            )}
          >
            {label ? (
              <div className="lafke-menu__label py-1 px-2 text-lafke-muted text-xs">{label}</div>
            ) : null}
            {children}
            {footer ? (
              <div className="lafke-menu__footer py-1 px-2 text-lafke-muted text-xs">{footer}</div>
            ) : null}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

export interface MenuItemProps extends WithClass<ComponentProps<typeof BaseMenu.Item>> {
  danger?: boolean;
  /** Right-aligned hint, such as a shortcut. */
  shortcut?: ReactNode;
  /** Shows a chevron, for an item that opens a submenu. */
  submenu?: boolean;
}

export function MenuItem({
  danger,
  shortcut,
  submenu,
  className,
  children,
  ...props
}: MenuItemProps) {
  return (
    <BaseMenu.Item
      className={cn(menuItemClasses, className)}
      data-danger={danger ? "" : undefined}
      {...props}
    >
      <span className="lafke-menu__text flex-1">{children}</span>
      {shortcut ? (
        <span className="lafke-menu__shortcut text-lafke-muted text-xs/5">{shortcut}</span>
      ) : null}
      {submenu ? <ChevronRight size={14} aria-hidden="true" /> : null}
    </BaseMenu.Item>
  );
}

export function MenuCheckboxItem({
  className,
  children,
  ...props
}: WithClass<ComponentProps<typeof BaseMenu.CheckboxItem>>) {
  return (
    <BaseMenu.CheckboxItem className={cn(menuItemClasses, className)} {...props}>
      <BaseMenu.CheckboxItemIndicator
        className="lafke-menu__check inline-flex w-3.5 text-lafke-default data-[unchecked]:invisible"
        keepMounted
      >
        <Check size={14} aria-hidden="true" />
      </BaseMenu.CheckboxItemIndicator>
      <span className="lafke-menu__text flex-1">{children}</span>
    </BaseMenu.CheckboxItem>
  );
}

export function MenuSeparator() {
  return <div role="separator" className="lafke-menu__separator h-px my-2 mx-0 bg-lafke-line" />;
}

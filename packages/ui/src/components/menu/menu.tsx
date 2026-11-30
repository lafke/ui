import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "../select/select.css";
import "./menu.css";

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
          className="lafke-popup-positioner"
        >
          <BaseMenu.Popup className="lafke-menu">
            {label ? <div className="lafke-menu__label">{label}</div> : null}
            {children}
            {footer ? <div className="lafke-menu__footer">{footer}</div> : null}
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
      className={cx("lafke-menu__item", className)}
      data-danger={danger ? "" : undefined}
      {...props}
    >
      <span className="lafke-menu__text">{children}</span>
      {shortcut ? <span className="lafke-menu__shortcut">{shortcut}</span> : null}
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
    <BaseMenu.CheckboxItem className={cx("lafke-menu__item", className)} {...props}>
      <BaseMenu.CheckboxItemIndicator className="lafke-menu__check" keepMounted>
        <Check size={14} aria-hidden="true" />
      </BaseMenu.CheckboxItemIndicator>
      <span className="lafke-menu__text">{children}</span>
    </BaseMenu.CheckboxItem>
  );
}

export function MenuSeparator() {
  return <div role="separator" className="lafke-menu__separator" />;
}

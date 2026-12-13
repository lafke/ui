import { StableLabel } from "../../utils/stable-label";
import { PanelLeftClose, PanelLeftOpen, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { IconButton } from "../icon-button";
import { Tooltip } from "../tooltip";
import { cn } from "../../utils/cn";

const labelMotion =
  "truncate transition-opacity duration-150 ease-in-out motion-reduce:transition-none group-data-collapsed/sidebar:opacity-0";
export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
  disabled?: boolean;
}
export interface SidebarProps {
  items: readonly SidebarItem[];
  current?: string;
  label?: string;
  heading?: ReactNode;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  collapsible?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  onNavigate?: (item: SidebarItem) => void;
  className?: string;
}
export function Sidebar({
  items,
  current,
  label = "Navigation",
  heading,
  collapsed,
  defaultCollapsed = false,
  collapsible = true,
  onCollapsedChange,
  onNavigate,
  className,
}: SidebarProps) {
  const [internal, setInternal] = useState(defaultCollapsed);
  const compact = collapsible && (collapsed ?? internal);
  const Toggle = compact ? PanelLeftOpen : PanelLeftClose;
  return (
    <nav
      aria-label={label}
      data-collapsed={compact ? "" : undefined}
      className={cn(
        "lafke-sidebar group/sidebar flex flex-col gap-1 box-border w-60 max-w-full p-3 border-0 bg-lafke-canvas text-lafke-default font-lafke-sans text-sm data-collapsed:w-17",
        "transition-[width] duration-200 ease-in-out motion-reduce:transition-none",
        className,
      )}
    >
      {(heading != null || collapsible) && (
        <div className="lafke-sidebar__heading flex items-center mb-2 font-semibold">
          <div
            aria-hidden={compact}
            className={cn("lafke-sidebar__title min-w-0 flex-1", labelMotion)}
          >
            <span className="lafke-sidebar__heading-text pl-3">{heading}</span>
          </div>
          {collapsible && (
            <IconButton
              tone="secondary"
              size="small"
              className="flex-none bg-transparent border-transparent transition-[margin,background-color] duration-200 ease-in-out motion-reduce:transition-none group-data-collapsed/sidebar:mr-1.75"
              aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!compact}
              onClick={() => {
                if (collapsed === undefined) setInternal(!compact);
                onCollapsedChange?.(!compact);
              }}
            >
              <Toggle size={16} aria-hidden="true" />
            </IconButton>
          )}
        </div>
      )}
      {items.map((item) => {
        const Icon = item.icon;
        return (
          // Shows the name of an icon on hover and focus. Always there, so the link stays put.
          <Tooltip key={item.href} content={item.label} side="right" disabled={!compact}>
            <a
              href={item.disabled ? undefined : item.href}
              role={item.disabled ? "link" : undefined}
              aria-disabled={item.disabled || undefined}
              aria-current={current === item.href ? "page" : undefined}
              aria-label={compact ? item.label : undefined}
              onClick={item.disabled ? undefined : () => onNavigate?.(item)}
              className={cn(
                "lafke-sidebar__link flex items-center gap-2.5 min-h-9 pointer-coarse:min-h-11 rounded-md text-lafke-default no-underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
                "aria-[current=page]:bg-lafke-surface-selected aria-[current=page]:text-lafke-primary aria-[current=page]:font-medium",
                "px-3 overflow-hidden transition-colors duration-150 ease-in-out motion-reduce:transition-none",
                item.disabled
                  ? "text-lafke-disabled cursor-not-allowed"
                  : "[&:hover:not([aria-current])]:bg-lafke-surface-hover",
              )}
            >
              <Icon className="lafke-sidebar__icon flex-none" size={18} aria-hidden="true" />
              <span aria-hidden={compact} className={cn("lafke-sidebar__label", labelMotion)}>
                <StableLabel active={current === item.href}>{item.label}</StableLabel>
              </span>
            </a>
          </Tooltip>
        );
      })}
    </nav>
  );
}

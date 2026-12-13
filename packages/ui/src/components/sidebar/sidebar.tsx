import { PanelLeftClose, PanelLeftOpen, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { IconButton } from "../icon-button";
import { cn } from "../../utils/cn";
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
        "lafke-sidebar flex flex-col gap-1 box-border w-60 max-w-full p-3 border border-solid border-lafke-line rounded-lg bg-lafke-surface text-lafke-default font-lafke-sans text-sm data-collapsed:w-17",
        className,
      )}
    >
      {(heading != null || collapsible) && (
        <div
          className={cn(
            "lafke-sidebar__heading flex items-center gap-2 mb-2 font-semibold",
            compact ? "justify-center" : "pl-3",
          )}
        >
          {!compact && (
            <div className="lafke-sidebar__title flex-1 min-w-0 truncate">{heading}</div>
          )}
          {collapsible && (
            <IconButton
              tone="secondary"
              size="small"
              className="border-transparent"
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
          <a
            key={item.href}
            href={item.disabled ? undefined : item.href}
            role={item.disabled ? "link" : undefined}
            aria-disabled={item.disabled || undefined}
            aria-current={current === item.href ? "page" : undefined}
            aria-label={compact ? item.label : undefined}
            title={compact ? item.label : undefined}
            onClick={item.disabled ? undefined : () => onNavigate?.(item)}
            className={cn(
              "lafke-sidebar__link flex items-center gap-3 min-h-10 rounded-md text-lafke-default no-underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1",
              "aria-[current=page]:bg-lafke-brand-50 aria-[current=page]:text-lafke-primary aria-[current=page]:font-medium",
              compact ? "justify-center" : "px-3",
              item.disabled ? "text-lafke-disabled cursor-not-allowed" : "hover:bg-lafke-brand-50",
            )}
          >
            <Icon className="lafke-sidebar__icon flex-none" size={18} aria-hidden="true" />
            {!compact && <span className="lafke-sidebar__label truncate">{item.label}</span>}
          </a>
        );
      })}
    </nav>
  );
}

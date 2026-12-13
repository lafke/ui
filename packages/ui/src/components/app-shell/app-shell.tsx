import { Menu } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Sidebar, type SidebarProps } from "../sidebar";
import { IconButton } from "../icon-button";
import { Drawer } from "../drawer";
import { cn } from "../../utils/cn";

export interface AppShellProps {
  navigation: SidebarProps;
  header: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  menuLabel?: string;
}
export function AppShell({
  navigation,
  header,
  actions,
  children,
  className,
  menuLabel = "Open navigation",
}: AppShellProps) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);
  return (
    <div
      className={cn(
        "lafke-app-shell box-border [&_*]:box-border flex min-w-0 bg-lafke-surface text-lafke-default font-lafke-sans text-sm",
        className,
      )}
    >
      <div className="lafke-app-shell__rail hidden md:flex flex-none border-0 border-r border-solid border-lafke-line">
        <Sidebar {...navigation} className={cn("border-0 rounded-none", navigation.className)} />
      </div>
      <div className="lafke-app-shell__page min-w-0 flex-1">
        <header className="lafke-app-shell__header flex items-center gap-3 min-h-14 px-4 md:px-6 border-0 border-b border-solid border-lafke-line">
          <Drawer
            side="left"
            title={navigation.label ?? "Navigation"}
            open={open}
            onOpenChange={setOpen}
            trigger={
              <IconButton
                className="md:hidden flex-none"
                size="small"
                tone="secondary"
                aria-label={menuLabel}
              >
                <Menu size={18} aria-hidden="true" />
              </IconButton>
            }
          >
            <Sidebar
              {...navigation}
              heading={undefined}
              collapsible={false}
              className="w-full border-0 p-0"
              onNavigate={(item) => {
                setOpen(false);
                navigation.onNavigate?.(item);
              }}
            />
          </Drawer>
          <div className="lafke-app-shell__title min-w-0 flex-1 truncate text-lg font-semibold tracking-tight md:text-2xl">
            {header}
          </div>
          {actions && (
            <div className="lafke-app-shell__actions flex items-center gap-2">{actions}</div>
          )}
        </header>
        <main className="lafke-app-shell__main min-w-0 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { cx } from "../../utils/cx";
import "./tabs.css";

type WithClass<T extends { className?: unknown }> = Omit<T, "className"> & { className?: string };

export function Tabs({ className, ...props }: WithClass<ComponentProps<typeof BaseTabs.Root>>) {
  return <BaseTabs.Root className={cx("lafke-tabs", className)} {...props} />;
}

export function TabsList({
  className,
  children,
  ...props
}: WithClass<ComponentProps<typeof BaseTabs.List>>) {
  return (
    <BaseTabs.List className={cx("lafke-tabs__list", className)} {...props}>
      {children}
      <BaseTabs.Indicator className="lafke-tabs__indicator" />
    </BaseTabs.List>
  );
}

export function Tab({ className, ...props }: WithClass<ComponentProps<typeof BaseTabs.Tab>>) {
  return <BaseTabs.Tab className={cx("lafke-tabs__tab", className)} {...props} />;
}

export function TabPanel({
  className,
  ...props
}: WithClass<ComponentProps<typeof BaseTabs.Panel>>) {
  return <BaseTabs.Panel className={cx("lafke-tabs__panel", className)} {...props} />;
}

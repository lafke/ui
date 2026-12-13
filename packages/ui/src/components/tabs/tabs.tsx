import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";

type WithClass<T extends { className?: unknown }> = Omit<T, "className"> & { className?: string };

export function Tabs({ className, ...props }: WithClass<ComponentProps<typeof BaseTabs.Root>>) {
  return <BaseTabs.Root className={cn("lafke-tabs font-lafke-sans", className)} {...props} />;
}

export function TabsList({
  className,
  children,
  ...props
}: WithClass<ComponentProps<typeof BaseTabs.List>>) {
  return (
    <BaseTabs.List
      className={cn(
        "lafke-tabs__list relative flex gap-2 border-0 border-b border-solid border-b-lafke-line",
        className,
      )}
      {...props}
    >
      {children}
      <BaseTabs.Indicator className="lafke-tabs__indicator translate-x-(--active-tab-left) transition-[translate,width] duration-150 ease-in-out motion-reduce:transition-none absolute bottom-[-1px] left-0 w-[var(--active-tab-width)] h-0.5 bg-lafke-primary" />
    </BaseTabs.List>
  );
}

export function Tab({ className, ...props }: WithClass<ComponentProps<typeof BaseTabs.Tab>>) {
  return (
    <BaseTabs.Tab
      className={cn(
        "lafke-tabs__tab hover:not-data-[disabled]:text-lafke-primary py-3 px-2 border-0 bg-transparent text-lafke-default font-lafke-sans font-normal text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2 focus-visible:rounded-sm data-[active]:text-lafke-primary data-[disabled]:text-lafke-disabled data-[disabled]:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

export function TabPanel({
  className,
  ...props
}: WithClass<ComponentProps<typeof BaseTabs.Panel>>) {
  return (
    <BaseTabs.Panel
      className={cn(
        "lafke-tabs__panel pt-4 text-lafke-default text-sm focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}

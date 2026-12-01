import { Tabs as TabsPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

// Radix: role=tablist/tab/tabpanel, strzałki, Home/End. Wygląd z tokenów, bez animowanego wskaźnika.
export function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-3", className)} {...props} />;
}

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn("inline-flex h-10 w-fit items-center gap-1 rounded-control-lg bg-surface-sunken p-1 shadow-inset", className)}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex h-8 select-none items-center justify-center whitespace-nowrap rounded-control px-3 text-sm font-medium text-fg-muted",
        "transition-[background-color,color,box-shadow] duration-(--duration-fast) ease-standard motion-reduce:transition-none",
        "hover:text-fg",
        "data-[state=active]:bg-surface-card data-[state=active]:text-fg data-[state=active]:shadow-sm",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        "disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus", className)}
      {...props}
    />
  );
}

"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { startPress } from "@/registry/squish/ui/pressable"

function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn(
        "group/tabs flex gap-4 data-[orientation=horizontal]:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit max-w-full shrink-0 items-center text-muted-foreground group-data-[orientation=horizontal]/tabs:overflow-x-auto group-data-[orientation=horizontal]/tabs:[scrollbar-width:none] group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:items-stretch",
  {
    variants: {
      variant: {
        default:
          "rounded-[calc(var(--radius)*0.8+6px)] bg-secondary p-1.5 shadow-[inset_0_3px_0_var(--secondary-edge)]",
        line: "gap-1",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function TabsList({
  className,
  children,
  variant = "default",
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        renderBeforeHydration
        className={cn(
          "absolute top-0 left-0 -z-10 transition-[translate,width,height] duration-300 ease-[cubic-bezier(0.34,1.15,0.64,1)] motion-reduce:transition-none",
          // Default: one keycap that slides under the active label.
          "group-data-[variant=default]/tabs-list:h-[calc(var(--active-tab-height)-var(--depth-sm))] group-data-[variant=default]/tabs-list:w-(--active-tab-width) group-data-[variant=default]/tabs-list:translate-x-(--active-tab-left) group-data-[variant=default]/tabs-list:translate-y-(--active-tab-top) group-data-[variant=default]/tabs-list:rounded-[calc(var(--radius)*0.8)] group-data-[variant=default]/tabs-list:bg-primary group-data-[variant=default]/tabs-list:shadow-[0_var(--depth-sm)_0_var(--primary-edge)]",
          // Line: a chunky bar along the active label.
          "group-data-[variant=line]/tabs-list:rounded-full group-data-[variant=line]/tabs-list:bg-primary",
          "group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:h-1.5 group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:w-(--active-tab-width) group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:translate-x-(--active-tab-left) group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:translate-y-[calc(var(--active-tab-top)+var(--active-tab-height)-100%)]",
          "group-data-[variant=line]/tabs-list:data-[orientation=vertical]:h-(--active-tab-height) group-data-[variant=line]/tabs-list:data-[orientation=vertical]:w-1.5 group-data-[variant=line]/tabs-list:data-[orientation=vertical]:translate-y-(--active-tab-top)"
        )}
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  onPointerDown,
  ...props
}: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(
        "inline-flex h-10 flex-1 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-[calc(var(--radius)*0.8)] px-5 pb-(--depth-sm) text-base font-bold whitespace-nowrap outline-none select-none",
        "hover:text-foreground data-active:text-primary-foreground",
        "transition-[color,padding] duration-200 data-[press=down]:pt-(--depth-sm) data-[press=down]:pb-0 data-[press=down]:transition-none",
        "focus-visible:outline-3 focus-visible:outline-solid focus-visible:-outline-offset-3 focus-visible:outline-foreground",
        "group-data-[orientation=vertical]/tabs:justify-start group-data-[orientation=vertical]/tabs:flex-none",
        "group-data-[variant=line]/tabs-list:data-active:text-foreground group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:h-12 group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:pb-2",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_.lucide]:stroke-[2.75] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 rounded-(--radius) outline-none focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-ring",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }

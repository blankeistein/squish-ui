import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { Pressable } from "@/registry/squish/ui/pressable"

/** One card is shared by all items. It moves and resizes from one to the next. */
function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn("relative flex max-w-max flex-1 items-center", className)}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: NavigationMenuPrimitive.List.Props) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("flex flex-1 list-none items-center gap-1", className)}
      {...props}
    />
  )
}

function NavigationMenuItem({ ...props }: NavigationMenuPrimitive.Item.Props) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" {...props} />
}

/** Also for a plain link in the bar: `className={navigationMenuTriggerStyle()}`. */
const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger inline-flex h-12 w-max cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-(--radius) px-4 text-base font-bold whitespace-nowrap transition-[scale,background-color] duration-[260ms,120ms] ease-(--ease-release) outline-none select-none hover:bg-accent focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-solid focus-visible:outline-ring data-active:bg-secondary data-active:text-secondary-foreground data-popup-open:bg-secondary data-popup-open:text-secondary-foreground data-[press=down]:scale-95 data-[press=down]:transition-none disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      render={<Pressable />}
      className={cn(navigationMenuTriggerStyle(), "pr-3", className)}
      {...props}
    >
      {children}
      <NavigationMenuPrimitive.Icon
        render={
          <ChevronDownIcon className="size-5 stroke-[2.75] text-muted-foreground transition-[rotate] duration-300 ease-(--ease-squish) data-popup-open:rotate-180 data-popup-open:text-current motion-reduce:transition-none" />
        }
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "h-full w-max max-w-[calc(100vw-1.75rem)] p-2",
        // Slides along with the direction you move in.
        "transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2 data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuPositioner({
  className,
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 10,
  ...props
}: NavigationMenuPrimitive.Positioner.Props) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        data-slot="navigation-menu-positioner"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={12}
        className={cn(
          "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-300 ease-[cubic-bezier(0.34,1.15,0.64,1)] data-instant:transition-none motion-reduce:transition-none",
          // Keeps the card open while the mouse crosses the gap.
          "before:absolute before:inset-x-0 before:-top-2.5 before:h-2.5 data-[side=top]:before:top-full",
          className
        )}
        {...props}
      >
        <NavigationMenuPrimitive.Popup
          data-slot="navigation-menu-popup"
          className={cn(
            "squish-edge relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-[calc(var(--radius)*1.2)] border-2 border-border bg-popover text-popover-foreground outline-hidden [--edge:var(--card-edge)]",
            "transition-[opacity,scale,width,height] duration-300 ease-[cubic-bezier(0.34,1.15,0.64,1)] data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-100 data-ending-style:ease-in data-starting-style:scale-90 data-starting-style:opacity-0 motion-reduce:transition-none"
          )}
        >
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden rounded-[inherit]" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  )
}

/** Set `active` on the page people are on. */
function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex items-center gap-3 rounded-[calc(var(--radius)*0.8)] p-3 text-base font-medium outline-none hover:bg-accent focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-solid focus-visible:outline-ring active:bg-secondary data-active:bg-secondary data-active:text-secondary-foreground [&_.lucide]:stroke-[2.75] [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    />
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
}

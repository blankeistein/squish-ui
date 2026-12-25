"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { startPress } from "@/registry/squish/ui/pressable"

const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1.5", className)}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("min-w-0 flex-1 truncate text-start", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  onPointerDown,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(
        "group/select-trigger squish flex w-fit max-w-full cursor-pointer items-center justify-between gap-3 rounded-(--radius) border-2 border-input bg-card font-bold whitespace-nowrap text-card-foreground outline-none select-none [--edge:var(--input)] [--squish-x:1.01] hover:bg-accent",
        "data-[size=default]:h-12 data-[size=default]:px-4 data-[size=default]:text-base data-[size=sm]:h-9 data-[size=sm]:px-3 data-[size=sm]:text-sm",
        "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
        // The key stays pushed in for as long as its list is open.
        "data-popup-open:squish-latched data-popup-open:border-primary data-popup-open:[--edge:var(--primary-edge)]",
        "data-placeholder:text-muted-foreground",
        "aria-invalid:border-destructive aria-invalid:[--edge:var(--destructive)] data-invalid:border-destructive data-invalid:[--edge:var(--destructive)]",
        "disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_.lucide]:stroke-[2.75] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="text-muted-foreground transition-[rotate] duration-300 ease-(--ease-squish) group-data-popup-open/select-trigger:rotate-180 motion-reduce:transition-none" />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 12,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50 outline-none focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-ring"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            // Leaves room for the edge when the list fills the screen.
            "squish-edge relative max-h-[calc(var(--available-height)-var(--depth))] min-w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-[calc(var(--radius)*0.8+6px)] border-2 border-border bg-popover p-1.5 text-popover-foreground [--edge:var(--card-edge)]",
            "transition-[scale,opacity] duration-[260ms,100ms] ease-(--ease-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-100 data-ending-style:ease-in data-starting-style:scale-85 data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(
        "px-3 pt-2 pb-1 text-sm font-bold text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-11 w-full cursor-pointer scroll-my-1.5 items-center gap-2.5 rounded-[calc(var(--radius)*0.8)] py-1.5 pe-10 ps-3 text-base font-medium select-none",
        // The highlight follows both the pointer and the arrow keys.
        "outline-hidden data-highlighted:bg-secondary data-highlighted:text-secondary-foreground data-selected:font-bold",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_.lucide]:stroke-[2.75] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center gap-2.5">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="absolute end-2.5 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground" />
        }
      >
        <CheckIcon className="size-4 stroke-[3.5]!" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none mx-3 my-1.5 h-0.5 bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "sticky -top-1.5 z-10 -mx-1.5 flex h-8 items-center justify-center bg-popover text-muted-foreground",
        className
      )}
      {...props}
    >
      <ChevronUpIcon className="size-5 stroke-[2.75]" />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "sticky -bottom-1.5 z-10 -mx-1.5 flex h-8 items-center justify-center bg-popover text-muted-foreground",
        className
      )}
      {...props}
    >
      <ChevronDownIcon className="size-5 stroke-[2.75]" />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}

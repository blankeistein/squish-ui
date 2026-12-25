"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import { cn } from "cn"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

// The highlight follows both the pointer and the arrow keys.
const itemStyles =
  "relative flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[calc(var(--radius)*0.8)] px-3 py-1.5 text-base font-medium outline-hidden select-none data-highlighted:bg-secondary data-highlighted:text-secondary-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:ps-[2.625rem] [&_.lucide]:stroke-[2.75] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5"

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuPortal({ ...props }: ContextMenuPrimitive.Portal.Props) {
  return <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
}

/** The area to end-click, or to press and hold on a phone. */
function ContextMenuTrigger({
  className,
  ...props
}: ContextMenuPrimitive.Trigger.Props) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      // Keeps iPhones from selecting text or opening their own menu.
      className={cn("select-none [-webkit-touch-callout:none]", className)}
      {...props}
    />
  )
}

function ContextMenuContent({
  align = "start",
  alignOffset = 4,
  side = "inline-end",
  sideOffset = 0,
  className,
  ...props
}: ContextMenuPrimitive.Popup.Props &
  Pick<
    ContextMenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        className="isolate z-50 outline-hidden"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-content"
          className={cn(
            // Leaves room for the edge when the menu fills the screen.
            "squish-edge max-h-[calc(var(--available-height)-var(--depth))] max-w-(--available-width) min-w-52 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-[calc(var(--radius)*0.8+6px)] border-2 border-border bg-popover p-1.5 text-popover-foreground outline-hidden [--edge:var(--card-edge)]",
            "transition-[scale,opacity] duration-[260ms,100ms] ease-(--ease-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-100 data-ending-style:ease-in data-starting-style:scale-85 data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuGroup({ ...props }: ContextMenuPrimitive.Group.Props) {
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
}

/** Names a group, so it has to sit inside `ContextMenuGroup`. */
function ContextMenuLabel({
  className,
  inset,
  ...props
}: ContextMenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        "px-3 pt-2 pb-1 text-sm font-bold text-muted-foreground data-inset:ps-[2.625rem]",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: ContextMenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/context-menu-item",
        itemStyles,
        "data-[variant=destructive]:text-destructive-text data-[variant=destructive]:data-highlighted:bg-destructive data-[variant=destructive]:data-highlighted:text-destructive-foreground",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSub({ ...props }: ContextMenuPrimitive.SubmenuRoot.Props) {
  return <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        itemStyles,
        "data-popup-open:bg-secondary data-popup-open:text-secondary-foreground",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="-me-1 ms-auto rtl:rotate-180" />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({
  align = "start",
  alignOffset = -8,
  side = "inline-end",
  sideOffset = 12,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      className={cn("min-w-40", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  inset,
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-inset={inset}
      className={cn("group/context-menu-item", itemStyles, className)}
      {...props}
    >
      <span
        data-slot="context-menu-checkbox-item-indicator"
        className="pointer-events-none grid size-6 shrink-0 place-items-center rounded-[min(calc(var(--radius)*0.45),0.5rem)] border-2 border-input bg-card group-data-checked/context-menu-item:border-primary group-data-checked/context-menu-item:bg-primary group-data-checked/context-menu-item:text-primary-foreground"
      >
        <ContextMenuPrimitive.CheckboxItemIndicator className="transition-[scale] duration-300 ease-(--ease-release) data-ending-style:scale-0 data-ending-style:duration-75 data-starting-style:scale-0 motion-reduce:transition-none">
          <CheckIcon className="size-4 stroke-[3.75]!" />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioGroup({ ...props }: ContextMenuPrimitive.RadioGroup.Props) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

function ContextMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: ContextMenuPrimitive.RadioItem.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-inset={inset}
      className={cn("group/context-menu-item", itemStyles, className)}
      {...props}
    >
      <span
        data-slot="context-menu-radio-item-indicator"
        className="pointer-events-none grid size-6 shrink-0 place-items-center rounded-full border-2 border-input bg-card group-data-checked/context-menu-item:border-primary group-data-checked/context-menu-item:bg-primary"
      >
        <ContextMenuPrimitive.RadioItemIndicator className="size-2.5 rounded-full bg-primary-foreground transition-[scale] duration-300 ease-(--ease-release) data-ending-style:scale-0 data-ending-style:duration-75 data-starting-style:scale-0 motion-reduce:transition-none" />
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuSeparator({
  className,
  ...props
}: ContextMenuPrimitive.Separator.Props) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("mx-3 my-1.5 h-0.5 bg-border", className)}
      {...props}
    />
  )
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        // Keeps the order of the keys in languages that read right to left.
        "ms-auto ps-4 [unicode-bidi:plaintext] text-sm font-bold text-muted-foreground group-data-highlighted/context-menu-item:text-current",
        className
      )}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
}

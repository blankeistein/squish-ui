"use client"

import * as React from "react"
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar"
import { cn } from "cn"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"

/** With one menu open, moving to the next name opens that one. */
function Menubar({ className, ...props }: MenubarPrimitive.Props) {
  return (
    <MenubarPrimitive
      data-slot="menubar"
      className={cn(
        "squish-edge flex w-fit max-w-full items-center gap-0.5 rounded-[calc(var(--radius)*0.8+4px)] border-2 border-border bg-card p-1 text-card-foreground [--edge:var(--card-edge)]",
        className
      )}
      {...props}
    />
  )
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuTrigger>) {
  return (
    <DropdownMenuTrigger
      data-slot="menubar-trigger"
      className={cn(
        "flex h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-[calc(var(--radius)*0.8)] px-4 text-base font-bold whitespace-nowrap outline-none select-none hover:bg-accent focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-solid focus-visible:outline-ring data-disabled:pointer-events-none data-disabled:opacity-50 data-popup-open:bg-secondary data-popup-open:text-secondary-foreground max-sm:px-3 [&_.lucide]:stroke-[2.75] [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    />
  )
}

function MenubarContent({
  alignOffset = -6,
  sideOffset = 18,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="menubar-content"
      alignOffset={alignOffset}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

// Everything inside a menu is the same as in Dropdown Menu.
export {
  Menubar,
  DropdownMenuCheckboxItem as MenubarCheckboxItem,
  MenubarContent,
  DropdownMenuGroup as MenubarGroup,
  DropdownMenuItem as MenubarItem,
  DropdownMenuLabel as MenubarLabel,
  DropdownMenu as MenubarMenu,
  DropdownMenuPortal as MenubarPortal,
  DropdownMenuRadioGroup as MenubarRadioGroup,
  DropdownMenuRadioItem as MenubarRadioItem,
  DropdownMenuSeparator as MenubarSeparator,
  DropdownMenuShortcut as MenubarShortcut,
  DropdownMenuSub as MenubarSub,
  DropdownMenuSubContent as MenubarSubContent,
  DropdownMenuSubTrigger as MenubarSubTrigger,
  MenubarTrigger,
}

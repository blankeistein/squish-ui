"use client"

import * as React from "react"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/squish/ui/context-menu"

const colours = { Sunny: "bg-primary", Sky: "bg-pop", Leaf: "bg-success" }

export default function Example() {
  const [colour, setColour] = React.useState<keyof typeof colours>("Sky")
  const [pinned, setPinned] = React.useState(true)

  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-44 w-full max-w-60 flex-col justify-between rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card p-5 font-bold">
        <span className={`h-3 w-16 rounded-full ${colours[colour]}`} />
        <span>
          Water the plants
          <span className="block text-sm text-muted-foreground">
            {pinned ? "Pinned to the top" : "Not pinned"}
          </span>
        </span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          Pinned
        </ContextMenuCheckboxItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Today</ContextMenuItem>
            <ContextMenuItem>This week</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup value={colour} onValueChange={setColour}>
          <ContextMenuLabel>Colour</ContextMenuLabel>
          {Object.keys(colours).map((name) => (
            <ContextMenuRadioItem key={name} value={name}>
              {name}
            </ContextMenuRadioItem>
          ))}
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}

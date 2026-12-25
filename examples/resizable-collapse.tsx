"use client"

import * as React from "react"
import { PanelLeftIcon } from "lucide-react"
import { usePanelRef } from "react-resizable-panels"

import { Button } from "@/registry/squish/ui/button"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/squish/ui/resizable"

const plants = ["Basil", "Mint", "Thyme", "Rosemary"]

export default function Example() {
  const list = usePanelRef()

  return (
    <div className="h-72 w-full max-w-lg overflow-hidden rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card">
      <ResizablePanelGroup>
        <ResizablePanel panelRef={list} collapsible defaultSize="35" minSize="25" maxSize="60">
          <ul className="grid gap-3 p-5 font-bold">
            {plants.map((plant) => (
              <li key={plant} className="truncate">{plant}</li>
            ))}
          </ul>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize list" />
        <ResizablePanel>
          <div className="flex flex-col items-start gap-4 p-5">
            <Button
              size="icon-sm"
              variant="outline"
              aria-label="Show or hide the list"
              onClick={() => {
                if (list.current?.isCollapsed()) list.current.expand()
                else list.current?.collapse()
              }}
            >
              <PanelLeftIcon />
            </Button>
            <p className="leading-relaxed">
              Basil likes sun and warm nights. Water it when the soil feels dry.
            </p>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

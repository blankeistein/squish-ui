"use client"

import * as React from "react"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/registry/squish/ui/menubar"

export default function Example() {
  const [grid, setGrid] = React.useState(true)
  const [ruler, setRuler] = React.useState(false)
  const [brush, setBrush] = React.useState("Round")

  return (
    <Menubar aria-label="Canvas">
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid}>
            Grid
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={ruler} onCheckedChange={setRuler}>
            Ruler
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Zoom</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>50%</MenubarItem>
              <MenubarItem>100%</MenubarItem>
              <MenubarItem>200%</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Brush</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Shape</MenubarLabel>
            <MenubarRadioGroup value={brush} onValueChange={setBrush}>
              {["Round", "Flat", "Marker"].map((shape) => (
                <MenubarRadioItem key={shape} value={shape}>
                  {shape}
                </MenubarRadioItem>
              ))}
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

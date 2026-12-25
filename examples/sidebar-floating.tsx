"use client"

import * as React from "react"
import { BikeIcon, FootprintsIcon, MapIcon, TrophyIcon, WavesIcon } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/squish/ui/sidebar"

const pages = [
  { name: "Walks", icon: FootprintsIcon },
  { name: "Rides", icon: BikeIcon },
  { name: "Swims", icon: WavesIcon },
  { name: "Routes", icon: MapIcon },
  { name: "Records", icon: TrophyIcon },
]

export default function Example() {
  const [current, setCurrent] = React.useState("Walks")

  return (
    <SidebarProvider>
      <Sidebar variant="floating">
        <SidebarHeader>
          <p className="px-3 pt-3 text-xl font-black">Outside</p>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {pages.map((page) => (
                <SidebarMenuItem key={page.name}>
                  <SidebarMenuButton
                    isActive={page.name === current}
                    onClick={() => setCurrent(page.name)}
                  >
                    <page.icon />
                    <span>{page.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-19 items-center gap-4 px-4 md:px-6">
          <SidebarTrigger />
          <h1 className="text-2xl font-extrabold">{current}</h1>
        </header>
        <div className="grid gap-4 px-4 pb-6 md:px-6">
          {["w-2/3", "w-1/2", "w-3/5", "w-2/5"].map((width) => (
            <div key={width} className="flex h-20 items-center rounded-(--radius) bg-muted px-5">
              <div className={`h-4 rounded-full bg-secondary ${width}`} />
            </div>
          ))}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

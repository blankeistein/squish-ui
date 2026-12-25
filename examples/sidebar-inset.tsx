"use client"

import * as React from "react"
import {
  ChevronRightIcon,
  EllipsisIcon,
  FolderIcon,
  InboxIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
} from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/squish/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/squish/ui/sidebar"

const folders = [
  { name: "Garden", notes: ["Seeds to buy", "Watering days", "Slug diary"] },
  { name: "Holiday", notes: ["Packing", "Ferry times"] },
]
const lists = ["Books to read", "Gift ideas"]

export default function Example() {
  const [current, setCurrent] = React.useState("Watering days")

  return (
    <SidebarProvider>
      <Sidebar variant="inset">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Folders</SidebarGroupLabel>
            <SidebarMenu>
              {folders.map((folder) => (
                <SidebarMenuItem key={folder.name}>
                  <Collapsible defaultOpen={folder.notes.includes(current)}>
                    <CollapsibleTrigger render={<SidebarMenuButton />}>
                      <FolderIcon />
                      <span>{folder.name}</span>
                      <ChevronRightIcon className="ml-auto size-5 transition-[rotate] group-data-panel-open/menu-button:rotate-90" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="py-0">
                      <SidebarMenuSub>
                        {folder.notes.map((note) => (
                          <SidebarMenuSubItem key={note}>
                            <SidebarMenuSubButton
                              render={<button type="button" />}
                              isActive={note === current}
                              onClick={() => setCurrent(note)}
                            >
                              <span>{note}</span>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Lists</SidebarGroupLabel>
            <SidebarGroupAction aria-label="New list">
              <PlusIcon />
            </SidebarGroupAction>
            <SidebarMenu>
              {lists.map((list) => (
                <SidebarMenuItem key={list}>
                  <SidebarMenuButton
                    isActive={list === current}
                    onClick={() => setCurrent(list)}
                  >
                    <InboxIcon />
                    <span>{list}</span>
                  </SidebarMenuButton>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<SidebarMenuAction showOnHover aria-label={`Options for ${list}`} />}
                    >
                      <EllipsisIcon />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuItem>
                        <PencilIcon />
                        Rename
                      </DropdownMenuItem>
                      <DropdownMenuItem variant="destructive">
                        <TrashIcon />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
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
          {["w-full", "w-11/12", "w-full", "w-2/3", "w-5/6", "w-1/2"].map((width, index) => (
            <div key={index} className={`h-4 rounded-full bg-muted ${width}`} />
          ))}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

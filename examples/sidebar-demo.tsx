"use client"

import * as React from "react"
import {
  CakeIcon,
  CalendarIcon,
  ChevronsUpDownIcon,
  EggFriedIcon,
  HouseIcon,
  LogOutIcon,
  SaladIcon,
  SettingsIcon,
  ShoppingBasketIcon,
  SoupIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/registry/squish/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/squish/ui/sidebar"

const groups = [
  {
    label: "Kitchen",
    items: [
      { name: "Home", icon: HouseIcon },
      { name: "Recipes", icon: SoupIcon },
      { name: "Shopping list", icon: ShoppingBasketIcon, badge: 4 },
      { name: "Meal plan", icon: CalendarIcon },
    ],
  },
  {
    label: "Collections",
    items: [
      { name: "Breakfast", icon: EggFriedIcon },
      { name: "Light lunches", icon: SaladIcon },
      { name: "Cakes", icon: CakeIcon },
    ],
  },
]

export default function Example() {
  const [current, setCurrent] = React.useState("Home")

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex h-14 items-center gap-3 overflow-hidden px-1 text-xl font-black whitespace-nowrap">
            <span className="grid size-10 shrink-0 place-items-center rounded-[calc(var(--radius)*0.65)] bg-primary text-primary-foreground">
              <SoupIcon className="size-6 stroke-[2.75]" />
            </span>
            Spoonful
          </div>
        </SidebarHeader>
        <SidebarContent>
          {groups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      tooltip={item.name}
                      isActive={item.name === current}
                      onClick={() => setCurrent(item.name)}
                    >
                      <item.icon />
                      <span>{item.name}</span>
                    </SidebarMenuButton>
                    {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                  <Avatar className="size-10">
                    <AvatarFallback className="bg-pop text-pop-foreground">RA</AvatarFallback>
                  </Avatar>
                  <span className="flex-1">Rani Adisti</span>
                  <ChevronsUpDownIcon className="size-5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start">
                  <DropdownMenuItem>
                    <SettingsIcon />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <LogOutIcon />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-19 items-center gap-4 px-4 md:px-6">
          <SidebarTrigger />
          <h1 className="text-2xl font-extrabold">{current}</h1>
        </header>
        <div className="grid flex-1 grid-cols-2 content-start gap-4 px-4 pb-6 md:px-6 xl:grid-cols-3">
          <div className="col-span-full h-44 rounded-[calc(var(--radius)*1.35)] bg-muted" />
          <div className="h-32 rounded-[calc(var(--radius)*1.35)] bg-muted" />
          <div className="h-32 rounded-[calc(var(--radius)*1.35)] bg-muted" />
          <div className="h-32 rounded-[calc(var(--radius)*1.35)] bg-muted max-xl:col-span-full" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

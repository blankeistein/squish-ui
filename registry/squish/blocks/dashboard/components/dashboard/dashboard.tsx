"use client"

import * as React from "react"
import {
  ChartColumnIcon,
  CroissantIcon,
  ReceiptTextIcon,
  StoreIcon,
} from "lucide-react"

import { Badge } from "@/registry/squish/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/squish/ui/sidebar"
import { Switch } from "@/registry/squish/ui/switch"
import { toast } from "@/registry/squish/ui/toast"

import { GOAL, ORDERS, PRODUCTS, salesOf, type Order, type Status } from "./data"
import { Menu } from "./menu"
import { NewOrder, type NewOrderData } from "./new-order"
import { Orders } from "./orders"
import { Overview } from "./overview"

const VIEWS = [
  { name: "Overview", icon: ChartColumnIcon },
  { name: "Orders", icon: ReceiptTextIcon },
  { name: "Menu", icon: CroissantIcon },
] as const

/** `footer` goes to the bottom of the sidebar. */
export function Dashboard({ footer }: { footer?: React.ReactNode }) {
  const [view, setView] = React.useState<(typeof VIEWS)[number]["name"]>("Overview")
  const [orders, setOrders] = React.useState(ORDERS)
  const [products, setProducts] = React.useState(PRODUCTS)
  const [open, setOpen] = React.useState(true)
  const fresh = orders.filter((order) => order.status === "New").length

  const patch = React.useCallback(
    (id: number, status: Status) =>
      setOrders((orders) =>
        orders.map((order) => (order.id === id ? { ...order, status } : order))
      ),
    []
  )

  const changeStatus = React.useCallback(
    (id: number, status: Status) => {
      const order = orders.find((order) => order.id === id)
      patch(id, status)
      if (order && status === "Picked up")
        toast.add({
          title: `${order.guest} has the order`,
          type: "success",
          actionProps: { children: "Undo", onClick: () => patch(id, order.status) },
        })
    },
    [orders, patch]
  )

  const cancel = React.useCallback(
    (id: number) => {
      const order = orders.find((order) => order.id === id)
      if (!order) return
      setOrders((orders) => orders.filter((order) => order.id !== id))
      toast.add({
        title: `Order of ${order.guest} cancelled`,
        type: "info",
        actionProps: {
          children: "Undo",
          onClick: () =>
            setOrders((orders) => [...orders, order].sort((a, b) => b.id - a.id)),
        },
      })
    },
    [orders]
  )

  function add(data: NewOrderData) {
    const id = Math.max(0, ...orders.map((order) => order.id)) + 1
    const next: Order[] = [{ id, status: "New", ...data }, ...orders]
    setOrders(next)
    const reached = salesOf(orders) < GOAL && salesOf(next) >= GOAL
    toast.add({
      title: reached ? "Goal reached!" : `Order for ${data.guest} added`,
      description: reached
        ? `The order for ${data.guest} did it.`
        : `Pick-up at ${data.time}`,
      type: "success",
    })
  }

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex h-14 items-center gap-3 overflow-hidden px-1 text-xl font-black whitespace-nowrap">
            <span className="grid size-10 shrink-0 place-items-center rounded-[calc(var(--radius)*0.65)] bg-primary text-primary-foreground">
              <CroissantIcon className="size-6 stroke-[2.75]" />
            </span>
            Crumb
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {VIEWS.map(({ name, icon: Icon }) => (
                <SidebarMenuItem key={name}>
                  <SidebarMenuButton
                    tooltip={name}
                    isActive={name === view}
                    onClick={() => setView(name)}
                  >
                    <Icon />
                    <span>{name}</span>
                  </SidebarMenuButton>
                  {name === "Orders" && fresh > 0 && (
                    <SidebarMenuBadge>
                      {fresh}
                      <span className="sr-only"> new</span>
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="group-data-[collapsible=icon]:hidden">
          <label className="flex cursor-pointer items-center gap-3 rounded-[calc(var(--radius)*0.8)] bg-muted px-4 py-3 font-bold">
            <StoreIcon className="size-5 stroke-[2.75]" />
            <span className="flex-1">{open ? "Shop is open" : "Shop is closed"}</span>
            <Switch checked={open} onCheckedChange={setOpen} aria-label="Shop is open" />
          </label>
          {footer}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-20 items-center gap-4 border-b-2 border-border bg-background px-4 pb-(--depth) md:px-8">
          <SidebarTrigger />
          <h1 className="text-2xl font-black">{view}</h1>
          {!open && <Badge variant="destructive">Closed</Badge>}
          <div className="ms-auto">
            <NewOrder products={products} disabled={!open} onAdd={add} />
          </div>
        </header>
        <div className="mx-auto w-full max-w-7xl px-4 py-8 pb-12 md:px-8">
          {view === "Overview" && (
            <Overview
              orders={orders}
              onStatusChange={changeStatus}
              onSeeOrders={() => setView("Orders")}
            />
          )}
          {view === "Orders" && (
            <Orders orders={orders} onStatusChange={changeStatus} onCancel={cancel} />
          )}
          {view === "Menu" && (
            <Menu
              products={products}
              orders={orders}
              onAvailableChange={(id, available) =>
                setProducts((products) =>
                  products.map((product) =>
                    product.id === id ? { ...product, available } : product
                  )
                )
              }
            />
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

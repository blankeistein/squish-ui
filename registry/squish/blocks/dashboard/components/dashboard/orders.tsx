"use client"

import * as React from "react"
import { EllipsisIcon, TrashIcon } from "lucide-react"

import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import {
  DataTable,
  DataTableColumns,
  dataTableColumns,
  DataTablePagination,
  DataTableSearch,
  DataTableToolbar,
  useDataTable,
} from "@/registry/squish/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"
import { ToggleGroup, ToggleGroupItem } from "@/registry/squish/ui/toggle-group"

import { linesText, money, STATUSES, totalOf, type Order, type Status } from "./data"
import { STATUS_COLORS } from "./status"

const column = dataTableColumns<Order>()

export function Orders({
  orders,
  onStatusChange,
  onCancel,
}: {
  orders: Order[]
  onStatusChange: (id: number, status: Status) => void
  onCancel: (id: number) => void
}) {
  const columns = React.useMemo(
    () =>
      column.columns([
        column.accessor((order) => `#${order.id}`, { id: "order", header: "Order" }),
        column.accessor("guest", {
          header: "Guest",
          enableHiding: false,
          cell: ({ getValue }) => <span className="font-bold">{getValue()}</span>,
        }),
        column.accessor((order) => linesText(order.lines), {
          id: "items",
          header: "Items",
          enableSorting: false,
        }),
        column.accessor("time", {
          header: "Pick-up",
          sortFn: (a, b) => a.original.time.localeCompare(b.original.time),
          cell: ({ getValue }) => <span className="tabular-nums">{getValue()}</span>,
        }),
        column.accessor("status", {
          header: "Status",
          filterFn: "equals",
          // In the order of the work, not of the alphabet.
          sortFn: (a, b) =>
            STATUSES.indexOf(a.original.status) - STATUSES.indexOf(b.original.status),
          cell: ({ getValue }) => (
            <Badge variant={STATUS_COLORS[getValue()]}>{getValue()}</Badge>
          ),
        }),
        column.accessor((order) => totalOf(order.lines), {
          id: "total",
          header: "Total",
          meta: { align: "end" },
          cell: ({ getValue }) => money(getValue()),
        }),
        column.display({
          id: "actions",
          enableHiding: false,
          meta: { align: "end" },
          header: () => <span className="sr-only">Actions</span>,
          cell: ({ row: { original: order } }) => (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Actions for the order of ${order.guest}`}
                  />
                }
              >
                <EllipsisIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuRadioGroup
                  aria-label="Status"
                  value={order.status}
                  onValueChange={(status) => onStatusChange(order.id, status as Status)}
                >
                  {STATUSES.map((status) => (
                    <DropdownMenuRadioItem key={status} value={status}>
                      {status}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={() => onCancel(order.id)}>
                  <TrashIcon /> Cancel order
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ),
        }),
      ]),
    [onStatusChange, onCancel]
  )
  const table = useDataTable({
    data: orders,
    columns,
    pageSize: 8,
    getRowId: (order) => String(order.id),
    // Stay on the same page when an order changes.
    autoResetPageIndex: false,
  })
  const status = table.getColumn("status")
  const chosen = (status?.getFilterValue() as Status | undefined) ?? "All"

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <DataTableToolbar>
        <div className="-m-1.5 max-w-full overflow-x-auto p-1.5 pb-[calc(var(--depth)+6px)] [scrollbar-width:none]">
          <ToggleGroup
            aria-label="Status"
            value={[chosen]}
            onValueChange={([next]) => {
              status?.setFilterValue(!next || next === "All" ? undefined : next)
              table.setPageIndex(0)
            }}
          >
            {["All", ...STATUSES].map((name) => (
              <ToggleGroupItem key={name} value={name}>{name}</ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className="flex flex-1 gap-3 max-sm:w-full sm:justify-end">
          <DataTableSearch table={table} placeholder="Search orders" />
          <DataTableColumns table={table} />
        </div>
      </DataTableToolbar>
      <DataTable table={table} aria-label="Orders" empty="No orders here." />
      <DataTablePagination table={table} />
    </div>
  )
}

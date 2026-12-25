"use client"

import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import {
  DataTable,
  dataTableColumns,
  DataTableToolbar,
  useDataTable,
} from "@/registry/squish/ui/data-table"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/registry/squish/ui/empty"
import { ToggleGroup, ToggleGroupItem } from "@/registry/squish/ui/toggle-group"

type Order = { id: string; guest: string; status: "Open" | "Ready" | "Late" }

const orders: Order[] = [
  { id: "#1042", guest: "Noor", status: "Ready" },
  { id: "#1043", guest: "Mateo", status: "Open" },
  { id: "#1044", guest: "Ines", status: "Open" },
]

const colors = { Open: "secondary", Ready: "success", Late: "destructive" } as const

const column = dataTableColumns<Order>()
const columns = column.columns([
  column.accessor("id", { header: "Order" }),
  column.accessor("guest", { header: "Guest" }),
  column.accessor("status", {
    header: "Status",
    filterFn: "equals",
    cell: ({ getValue }) => <Badge variant={colors[getValue()]}>{getValue()}</Badge>,
  }),
])

export default function Example() {
  const table = useDataTable({ data: orders, columns })
  const status = table.getColumn("status")
  const chosen = status?.getFilterValue() as Order["status"] | undefined

  return (
    <div className="grid w-full max-w-lg gap-6">
      <DataTableToolbar>
        <ToggleGroup
          aria-label="Status"
          value={chosen ? [chosen] : []}
          onValueChange={([next]) => status?.setFilterValue(next)}
        >
          <ToggleGroupItem value="Open">Open</ToggleGroupItem>
          <ToggleGroupItem value="Ready">Ready</ToggleGroupItem>
          <ToggleGroupItem value="Late">Late</ToggleGroupItem>
        </ToggleGroup>
      </DataTableToolbar>
      <DataTable
        table={table}
        empty={
          <Empty className="border-0 p-4 sm:p-6">
            <EmptyHeader>
              <EmptyTitle>Nothing is late</EmptyTitle>
              <EmptyDescription>Every order is on time.</EmptyDescription>
            </EmptyHeader>
            <Button variant="outline" onClick={() => table.resetColumnFilters()}>
              Show all orders
            </Button>
          </Empty>
        }
      />
    </div>
  )
}

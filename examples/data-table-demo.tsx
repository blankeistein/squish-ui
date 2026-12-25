"use client"

import { Badge } from "@/registry/squish/ui/badge"
import {
  DataTable,
  DataTableColumns,
  dataTableColumns,
  DataTablePagination,
  DataTableSearch,
  dataTableSelectColumn,
  DataTableToolbar,
  useDataTable,
} from "@/registry/squish/ui/data-table"

type Plant = {
  name: string
  room: string
  water: "Today" | "This week" | "Later"
  height: number
}

const plants: Plant[] = [
  { name: "Monstera", room: "Living room", water: "Today", height: 120 },
  { name: "Basil", room: "Kitchen", water: "Today", height: 22 },
  { name: "Snake plant", room: "Bedroom", water: "Later", height: 64 },
  { name: "Peace lily", room: "Hallway", water: "This week", height: 45 },
  { name: "Lemon tree", room: "Balcony", water: "Today", height: 135 },
  { name: "Aloe vera", room: "Kitchen", water: "Later", height: 30 },
  { name: "Boston fern", room: "Bathroom", water: "This week", height: 38 },
  { name: "Rubber plant", room: "Living room", water: "This week", height: 98 },
  { name: "Cactus", room: "Study", water: "Later", height: 12 },
  { name: "Mint", room: "Balcony", water: "Today", height: 25 },
  { name: "Orchid", room: "Bedroom", water: "This week", height: 41 },
  { name: "String of pearls", room: "Study", water: "Later", height: 18 },
]

const colors = { Today: "destructive", "This week": "warning", Later: "success" } as const

const order = Object.keys(colors)

const column = dataTableColumns<Plant>()
const columns = column.columns([
  dataTableSelectColumn<Plant>((plant) => `Select ${plant.name}`),
  column.accessor("name", {
    header: "Plant",
    enableHiding: false,
    cell: ({ getValue }) => <span className="font-bold">{getValue()}</span>,
  }),
  column.accessor("room", { header: "Room" }),
  column.accessor("water", {
    header: "Water",
    // By how soon, not by the alphabet.
    sortFn: (a, b) => order.indexOf(a.original.water) - order.indexOf(b.original.water),
    cell: ({ getValue }) => <Badge variant={colors[getValue()]}>{getValue()}</Badge>,
  }),
  column.accessor("height", {
    header: "Height",
    meta: { align: "end" },
    cell: ({ getValue }) => `${getValue()} cm`,
  }),
])

export default function Example() {
  const table = useDataTable({
    data: plants,
    columns,
    pageSize: 5,
    getRowId: (plant) => plant.name,
  })

  return (
    <div className="grid w-full gap-6">
      <DataTableToolbar>
        <DataTableSearch table={table} placeholder="Search plants" />
        <DataTableColumns table={table} className="ms-auto" />
      </DataTableToolbar>
      <DataTable table={table} empty="No plants found." />
      <DataTablePagination table={table} />
    </div>
  )
}

"use client"

import {
  DataTable,
  dataTableColumns,
  useDataTable,
} from "@/registry/squish/ui/data-table"

type Bake = { name: string; minutes: number; heat: number }

const bakes: Bake[] = [
  { name: "Scones", minutes: 14, heat: 220 },
  { name: "Banana bread", minutes: 60, heat: 175 },
  { name: "Focaccia", minutes: 25, heat: 230 },
]

// Outside the component, so they stay the same between renders.
const column = dataTableColumns<Bake>()
const columns = column.columns([
  column.accessor("name", { header: "Bake" }),
  column.accessor("minutes", { header: "Minutes", meta: { align: "end" } }),
  column.accessor("heat", { header: "Heat", meta: { align: "end" } }),
])

export default function Example() {
  const table = useDataTable({ data: bakes, columns })
  return <DataTable table={table} />
}

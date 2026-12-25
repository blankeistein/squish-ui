"use client"

import * as React from "react"
import { EllipsisIcon, PinIcon, TrashIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  DataTable,
  dataTableColumns,
  DataTablePagination,
  dataTableSelectColumn,
  DataTableToolbar,
  useDataTable,
} from "@/registry/squish/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"

type File = { id: number; name: string; size: number }

const start: File[] = [
  { id: 1, name: "Menu spring.pdf", size: 420 },
  { id: 2, name: "Logo round.svg", size: 12 },
  { id: 3, name: "Window display.jpg", size: 2300 },
  { id: 4, name: "Opening hours.docx", size: 88 },
]

const column = dataTableColumns<File>()

export default function Example() {
  const [files, setFiles] = React.useState(start)
  const columns = React.useMemo(
    () =>
      column.columns([
        dataTableSelectColumn<File>((file) => `Select ${file.name}`),
        column.accessor("name", { header: "Name" }),
        column.accessor("size", {
          header: "Size",
          meta: { align: "end" },
          cell: ({ getValue }) => `${getValue()} KB`,
        }),
        column.display({
          id: "actions",
          meta: { align: "end" },
          header: () => <span className="sr-only">Actions</span>,
          cell: ({ row }) => (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Actions for ${row.original.name}`}
                  />
                }
              >
                <EllipsisIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem><PinIcon /> Pin</DropdownMenuItem>
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() =>
                    setFiles((files) => files.filter(({ id }) => id !== row.original.id))
                  }
                >
                  <TrashIcon /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ),
        }),
      ]),
    []
  )
  const table = useDataTable({
    data: files,
    columns,
    getRowId: (file) => String(file.id),
  })
  const selected = table.getSelectedRowModel().rows

  return (
    <div className="grid w-full max-w-xl gap-6">
      <DataTableToolbar>
        <Button
          variant="destructive"
          disabled={selected.length === 0}
          onClick={() => {
            const ids = new Set(selected.map((row) => row.original.id))
            setFiles((files) => files.filter(({ id }) => !ids.has(id)))
            table.resetRowSelection()
          }}
        >
          <TrashIcon /> Delete selected
        </Button>
        <Button variant="outline" className="ms-auto" onClick={() => setFiles(start)}>
          Put back
        </Button>
      </DataTableToolbar>
      <DataTable table={table} empty="No files left." />
      <DataTablePagination table={table} />
    </div>
  )
}

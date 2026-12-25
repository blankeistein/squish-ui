"use client"

import * as React from "react"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFns,
  globalFilteringFeature,
  metaHelper,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type Column,
  type ReactTable,
  type RowData,
  type TableOptions,
} from "@tanstack/react-table"
import { cn } from "cn"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  Columns3Icon,
  SearchIcon,
} from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { Checkbox } from "@/registry/squish/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/squish/ui/input-group"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/squish/ui/table"

type ColumnMeta = {
  /** Use `end` for numbers. */
  align?: "start" | "center" | "end"
  /** The name in the columns menu, when the header is not plain text. */
  label?: string
}

const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns,
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  columnMeta: metaHelper<ColumnMeta>(),
})

type DataTableFeatures = typeof features
type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>

/** Helps you write columns with the right types. Call it outside your component. */
function dataTableColumns<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

/** A column of checkboxes. `label` names the row for screen readers. */
function dataTableSelectColumn<TData extends RowData>(
  label: (row: TData) => string = () => "Select row",
  allLabel = "Select all on this page"
) {
  return dataTableColumns<TData>().display({
    id: "select",
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        aria-label={allLabel}
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={label(row.original)}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
  })
}

/** Takes every option of TanStack Table. Keep `data` and `columns` stable between renders. */
function useDataTable<TData extends RowData>({
  pageSize = 10,
  initialState,
  ...options
}: Omit<TableOptions<DataTableFeatures, TData>, "features"> & {
  pageSize?: number
}): DataTableInstance<TData> {
  return useTable<DataTableFeatures, TData>({
    features,
    initialState: { pagination: { pageIndex: 0, pageSize }, ...initialState },
    ...options,
  } as TableOptions<DataTableFeatures, TData>)
}

const ALIGN = { start: "", center: "text-center", end: "text-end" }

/** The table itself. Headers you can sort by become keys. */
function DataTable<TData extends RowData>({
  table,
  empty = "Nothing found.",
  ...props
}: React.ComponentProps<typeof Table> & {
  table: DataTableInstance<TData>
  /** Shown when there are no rows. */
  empty?: React.ReactNode
}) {
  const { rows } = table.getRowModel()

  return (
    <Table {...props}>
      <TableHeader>
        {table.getHeaderGroups().map((group) => (
          <TableRow key={group.id}>
            {group.headers.map((header) => {
              const { column } = header
              const sorted = column.getIsSorted()
              const content = header.isPlaceholder ? null : (
                <table.FlexRender header={header} />
              )

              return (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  aria-sort={
                    sorted
                      ? sorted === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                  className={ALIGN[column.columnDef.meta?.align ?? "start"]}
                >
                  {content && column.getCanSort() ? (
                    <SortButton column={column}>{content}</SortButton>
                  ) : (
                    content
                  )}
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow
            key={row.id}
            data-state={row.getIsSelected() ? "selected" : undefined}
          >
            {row.getVisibleCells().map((cell) => (
              <TableCell
                key={cell.id}
                className={cn(
                  ALIGN[cell.column.columnDef.meta?.align ?? "start"],
                  cell.column.columnDef.meta?.align === "end" && "tabular-nums"
                )}
              >
                <table.FlexRender cell={cell} />
              </TableCell>
            ))}
          </TableRow>
        ))}
        {rows.length === 0 && (
          <TableRow className="hover:bg-transparent">
            <TableCell
              colSpan={table.getVisibleLeafColumns().length}
              className="h-32 text-center whitespace-normal text-muted-foreground"
            >
              {empty}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}

function SortButton<TData extends RowData>({
  column,
  children,
}: {
  column: Column<DataTableFeatures, TData>
  children: React.ReactNode
}) {
  const sorted = column.getIsSorted()
  const Icon =
    sorted === "asc" ? ArrowUpIcon : sorted ? ArrowDownIcon : ChevronsUpDownIcon
  const atEnd = column.columnDef.meta?.align === "end"

  return (
    <button
      type="button"
      data-slot="data-table-sort"
      data-sorted={sorted || undefined}
      onClick={column.getToggleSortingHandler()}
      className={cn(
        // As tall as the row, so it is easy to hit.
        "-mx-2 inline-flex h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[calc(var(--radius)*0.6)] px-2 font-bold outline-hidden select-none hover:text-foreground focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring focus-visible:outline-solid data-sorted:text-foreground",
        // The words stay above the numbers.
        atEnd && "flex-row-reverse"
      )}
    >
      {children}
      <Icon
        aria-hidden
        className={cn(
          "size-4 shrink-0 stroke-3",
          sorted ? "text-primary-text" : "opacity-60"
        )}
      />
    </button>
  )
}

/** A row above the table for the search field, filters and the columns menu. */
function DataTableToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-table-toolbar"
      className={cn("flex flex-wrap items-center gap-x-3 gap-y-4", className)}
      {...props}
    />
  )
}

/** Looks in every column, unless a column sets `enableGlobalFilter: false`. */
function DataTableSearch<TData extends RowData>({
  table,
  className,
  placeholder = "Search",
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "value" | "onChange"> & {
  table: DataTableInstance<TData>
}) {
  return (
    <InputGroup className={cn("min-w-40 flex-1 sm:max-w-80", className)}>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={(table.state.globalFilter as string | undefined) ?? ""}
        onChange={(event) => table.setGlobalFilter(event.target.value)}
        {...props}
      />
    </InputGroup>
  )
}

/** A menu to hide and show columns. */
function DataTableColumns<TData extends RowData>({
  table,
  children = "Columns",
  className,
  variant = "outline",
  ...props
}: React.ComponentProps<typeof Button> & { table: DataTableInstance<TData> }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger 
        // On phones only the icon, so the search field fits next to it.
        render={
          <Button variant={variant} className={cn("max-sm:px-4", className)} {...props} />
        }
      >
        <Columns3Icon />
        <span className="max-sm:sr-only">{children}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {table
          .getAllLeafColumns()
          .filter((column) => column.getCanHide())
          .map((column) => {
            const { header, meta } = column.columnDef
            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onCheckedChange={(checked) => column.toggleVisibility(checked)}
              >
                {meta?.label ?? (typeof header === "string" ? header : column.id)}
              </DropdownMenuCheckboxItem>
            )
          })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const LABELS = {
  rows: (from: number, to: number, total: number) => `${from} to ${to} of ${total}`,
  selected: (count: number) => `${count} selected`,
  previous: "Previous page",
  next: "Next page",
}

/** Shows which rows you see, or how many are selected, and turns the page. */
function DataTablePagination<TData extends RowData>({
  table,
  labels,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  table: DataTableInstance<TData>
  /** For other languages. */
  labels?: Partial<typeof LABELS>
}) {
  const text = { ...LABELS, ...labels }
  const { pageIndex, pageSize } = table.state.pagination
  const total = table.getRowCount()
  const from = Math.min(pageIndex * pageSize + 1, total)
  const to = Math.min((pageIndex + 1) * pageSize, total)
  const selected = table.getSelectedRowModel().rows.length

  return (
    <div
      data-slot="data-table-pagination"
      className={cn("flex items-center gap-3", className)}
      {...props}
    >
      <p
        aria-live="polite"
        className="me-auto text-sm font-bold text-muted-foreground tabular-nums"
      >
        {text.rows(from, to, total)}
        {selected > 0 && (
          <span className="text-foreground"> · {text.selected(selected)}</span>
        )}
      </p>
      <Button
        variant="outline"
        size="icon"
        aria-label={text.previous}
        disabled={!table.getCanPreviousPage()}
        // Keeps the focus on the first and last page.
        focusableWhenDisabled
        onClick={() => table.previousPage()}
      >
        <ChevronLeftIcon className="rtl:rotate-180" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        aria-label={text.next}
        disabled={!table.getCanNextPage()}
        focusableWhenDisabled
        onClick={() => table.nextPage()}
      >
        <ChevronRightIcon className="rtl:rotate-180" />
      </Button>
    </div>
  )
}

export {
  DataTable,
  DataTableColumns,
  DataTablePagination,
  DataTableSearch,
  DataTableToolbar,
  dataTableColumns,
  dataTableSelectColumn,
  useDataTable,
  type DataTableFeatures,
  type DataTableInstance,
}

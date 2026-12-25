import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/squish/ui/pagination"

export default function Example() {
  return (
    <Pagination>
      <PaginationContent className="w-full max-w-sm justify-between">
        <PaginationItem>
          <PaginationPrevious href="#newer" text="Newer" disabled />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#older" text="Older" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

"use client"

import * as React from "react"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/squish/ui/pagination"

const last = 12

/** The first, the last, and the ones around the current page. */
function pagesAround(page: number) {
  const start = Math.min(Math.max(page - 1, 2), last - 3)
  return [1, start, start + 1, start + 2, last]
}

export default function Example() {
  const [page, setPage] = React.useState(1)
  const pages = pagesAround(page)

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            size="icon-lg"
            render={<button type="button" />}
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          />
        </PaginationItem>
        {/* Phones have no room for the numbers. */}
        <PaginationItem className="px-3 text-lg font-bold tabular-nums sm:hidden">
          {page} of {last}
        </PaginationItem>
        {pages.map((number, index) => (
          <React.Fragment key={number}>
            {index > 0 && number > pages[index - 1] + 1 && (
              <PaginationItem className="max-sm:hidden">
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem className="max-sm:hidden">
              <PaginationLink
                render={<button type="button" />}
                aria-label={`Page ${number}`}
                isActive={number === page}
                onClick={() => setPage(number)}
              >
                {number}
              </PaginationLink>
            </PaginationItem>
          </React.Fragment>
        ))}
        <PaginationItem>
          <PaginationNext
            size="icon-lg"
            render={<button type="button" />}
            disabled={page === last}
            onClick={() => setPage(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

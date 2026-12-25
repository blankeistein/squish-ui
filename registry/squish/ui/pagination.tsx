"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { ChevronLeftIcon, ChevronRightIcon, EllipsisIcon } from "lucide-react"

import { buttonVariants } from "@/registry/squish/ui/button"
import { startPress } from "@/registry/squish/ui/pressable"

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="Pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-1.25 gap-y-3.5 sm:gap-x-2",
        className
      )}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = useRender.ComponentProps<"a"> &
  Pick<VariantProps<typeof buttonVariants>, "size"> & {
    /** The page being shown. */
    isActive?: boolean
    disabled?: boolean
  }

/** Pass `render` to use the link of your router, or a button. */
function PaginationLink({
  className,
  isActive = false,
  disabled = false,
  size = "icon-lg",
  href,
  onClick,
  render,
  ...props
}: PaginationLinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        href: disabled ? undefined : href,
        "aria-current": isActive ? "page" : undefined,
        "aria-disabled": disabled || undefined,
        tabIndex: disabled ? -1 : undefined,
        // It keeps the focus when it turns off, so Enter must do nothing.
        onClick: disabled ? (event) => event.preventDefault() : onClick,
        draggable: false,
        onPointerDown: startPress,
        className: cn(
          buttonVariants({ variant: isActive ? "default" : "outline", size }),
          // A little smaller on phones, and wide enough for three digits.
          size === "icon-lg" &&
            "w-auto min-w-[calc(3.5rem+var(--depth))] px-2 text-lg tabular-nums max-sm:h-12 max-sm:min-w-[calc(3rem+var(--depth))]",
          size === "lg" && "gap-2 px-6 max-sm:h-12 max-sm:px-3",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "pagination-link", press: "", active: isActive, disabled },
  })
}

function PaginationPrevious({
  text = "Previous",
  size = "lg",
  ...props
}: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink aria-label="Go to previous page" size={size} {...props}>
      <ChevronLeftIcon className="rtl:rotate-180" />
      {!size?.startsWith("icon") && <span className="max-sm:hidden">{text}</span>}
    </PaginationLink>
  )
}

function PaginationNext({
  text = "Next",
  size = "lg",
  ...props
}: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink aria-label="Go to next page" size={size} {...props}>
      {!size?.startsWith("icon") && <span className="max-sm:hidden">{text}</span>}
      <ChevronRightIcon className="rtl:rotate-180" />
    </PaginationLink>
  )
}

/** Stands for the pages left out. Screen readers skip it. */
function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden="true"
      className={cn(
        "flex h-12 w-8 items-center justify-center text-muted-foreground [&>svg]:size-6 [&>svg]:stroke-3",
        className
      )}
      {...props}
    >
      <EllipsisIcon />
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}

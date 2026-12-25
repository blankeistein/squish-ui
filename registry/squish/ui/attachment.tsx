"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@/registry/squish/ui/button"
import { startPress } from "@/registry/squish/ui/pressable"

const attachmentVariants = cva(
  [
    "group/attachment relative flex max-w-full min-w-0 shrink-0 rounded-(--radius) border-2 border-border bg-card text-card-foreground [--edge:var(--card-edge)]",
    "data-[state=error]:border-destructive data-[state=error]:[--edge:var(--destructive)] data-[state=idle]:border-dashed data-[state=idle]:border-input",
    // With an AttachmentTrigger the whole card is a key.
    "has-[>[data-slot=attachment-trigger]]:squish has-[>[data-slot=attachment-trigger]]:[--squish-x:1.01] has-[>[data-slot=attachment-trigger]]:[--squish-y:0.96] has-[>[data-slot=attachment-trigger]:hover]:bg-accent has-[>[data-slot=attachment-trigger]:focus-visible]:outline-3 has-[>[data-slot=attachment-trigger]:focus-visible]:outline-offset-[calc(var(--depth)+2px)] has-[>[data-slot=attachment-trigger]:focus-visible]:outline-ring",
    // A Progress inside is a little thinner.
    "[&_[data-slot=progress-indicator]]:shadow-[inset_0_-3px_0_var(--primary-edge)] [&_[data-slot=progress-indicator]]:before:hidden [&_[data-slot=progress-track]]:h-3 [&_[data-slot=progress-track]]:shadow-[inset_0_2px_0_var(--secondary-edge)]",
  ],
  {
    variants: {
      size: {
        default: "gap-3.5 p-2.5 text-base",
        sm: "gap-3 p-2 text-sm",
        xs: "gap-2 rounded-[calc(var(--radius)*0.75)] p-1.5 text-sm [--depth:var(--depth-sm)]",
      },
      orientation: {
        horizontal: "w-fit min-w-44 items-center",
        vertical: "w-36 flex-col data-[size=sm]:w-30 data-[size=xs]:w-24",
      },
    },
    defaultVariants: { size: "default", orientation: "horizontal" },
  }
)

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  onPointerDown,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
  }) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      data-press=""
      onPointerDown={(event) => {
        // The buttons on top of the card do not push it in.
        const target = event.target as Element
        if (target.closest("[data-slot=attachment-trigger]")) startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  )
}

/** An icon, a Spinner or, with `variant="image"`, a picture. */
function AttachmentMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & { variant?: "icon" | "image" }) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(
        "relative flex aspect-square w-14 shrink-0 items-center justify-center overflow-hidden rounded-[calc(var(--radius)*0.65)] bg-secondary text-secondary-foreground group-data-[size=sm]/attachment:w-11 group-data-[size=xs]/attachment:w-8 group-data-[size=xs]/attachment:rounded-[calc(var(--radius)*0.5)] group-data-[orientation=vertical]/attachment:w-full",
        "[&_.lucide]:stroke-[2.5] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-7 group-data-[size=sm]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-4.5 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-9",
        "group-data-[state=error]/attachment:bg-destructive group-data-[state=error]/attachment:text-white",
        "[&>img]:size-full [&>img]:object-cover [&>img]:transition-opacity group-data-[state=processing]/attachment:[&>img]:opacity-40 group-data-[state=uploading]/attachment:[&>img]:opacity-40 [&>img~svg]:absolute",
        className
      )}
      {...props}
    />
  )
}

function AttachmentContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "flex max-w-full min-w-0 flex-1 flex-col gap-0.5 leading-tight group-data-[orientation=horizontal]/attachment:last:pr-2.5 group-data-[orientation=vertical]/attachment:w-full group-data-[orientation=vertical]/attachment:px-1 group-data-[orientation=vertical]/attachment:pb-1 group-data-[size=xs]/attachment:gap-0 *:data-[slot=progress]:mt-1.5",
        className
      )}
      {...props}
    />
  )
}

function AttachmentTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-title"
      className={cn("block min-w-0 truncate py-px font-bold", className)}
      {...props}
    />
  )
}

function AttachmentDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "block min-w-0 truncate py-px text-sm font-medium text-muted-foreground tabular-nums group-data-[size=xs]/attachment:text-xs group-data-[state=error]/attachment:text-destructive-text",
        className
      )}
      {...props}
    />
  )
}

function AttachmentActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        "relative z-20 flex shrink-0 items-center gap-1 group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-4 group-data-[orientation=vertical]/attachment:right-4 group-data-[size=xs]/attachment:group-data-[orientation=vertical]/attachment:top-2.5 group-data-[size=xs]/attachment:group-data-[orientation=vertical]/attachment:right-2.5",
        className
      )}
      {...props}
    />
  )
}

/** Give it an `aria-label`, such as "Remove holiday.jpg". */
function AttachmentAction({
  size = "icon-sm",
  variant = "ghost",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="attachment-action"
      variant={variant}
      size={size}
      {...props}
    />
  )
}

/** Covers the card, below the actions. Pass `render` with a link to open a file. */
function AttachmentTrigger({
  className,
  render,
  type,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? type : (type ?? "button"),
        className: cn(
          "absolute inset-0 z-10 cursor-pointer rounded-[inherit] outline-hidden",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "attachment-trigger" },
  })
}

/** A row that scrolls sideways when it does not fit. */
function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-group"
      className={cn(
        // The padding is room for edges and focus outlines.
        "-mx-2.5 -my-1.5 flex max-w-[calc(100%+1.25rem)] min-w-0 snap-x scroll-px-2.5 gap-3 overflow-x-auto overscroll-x-contain px-2.5 pt-1.5 pb-3.5 [scrollbar-width:none] *:data-[slot=attachment]:snap-start",
        className
      )}
      {...props}
    />
  )
}

export {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
}

import * as React from "react"
import { cn } from "cn"
import { ChevronRightIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/squish/ui/collapsible"

/** The steps of a task, in order. */
function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="trace"
      className={cn(
        "flex w-full min-w-0 flex-col gap-2.5",
        // A TraceLine in a link or a button.
        "[&_:is(a,button):has(>[data-slot=trace-line])]:w-fit [&_:is(a,button):has(>[data-slot=trace-line])]:max-w-full [&_:is(a,button):has(>[data-slot=trace-line])]:cursor-pointer [&_:is(a,button):has(>[data-slot=trace-line])]:rounded-full [&_:is(a,button):has(>[data-slot=trace-line])]:text-start [&_:is(a,button):has(>[data-slot=trace-line]):focus-visible]:outline-3 [&_:is(a,button):has(>[data-slot=trace-line]):focus-visible]:outline-offset-3 [&_:is(a,button):has(>[data-slot=trace-line]):focus-visible]:outline-ring",
        className
      )}
      {...props}
    />
  )
}

/** Without a `status` it is a neutral step. */
function TraceLine({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & {
  status?: "pending" | "running" | "done" | "error"
}) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn(
        "group/trace-line flex w-fit max-w-full min-w-0 items-center gap-2.5 text-base font-bold text-muted-foreground in-[a,button]:hover:text-foreground data-[status=error]:text-destructive-text data-[status=pending]:opacity-60 data-[status=running]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** A round badge that takes the colour of the status. */
function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-icon"
      aria-hidden="true"
      className={cn(
        "grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground group-data-[status=done]/trace-line:bg-success group-data-[status=done]/trace-line:text-success-foreground group-data-[status=error]/trace-line:bg-destructive group-data-[status=error]/trace-line:text-white group-data-[status=running]/trace-line:bg-primary group-data-[status=running]/trace-line:text-primary-foreground [&_.lucide]:stroke-3 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-title"
      className={cn("min-w-0 truncate", className)}
      {...props}
    />
  )
}

/** How long it took, or how many results there are. */
function TraceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-description"
      className={cn(
        "shrink-0 text-sm font-medium text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TraceCollapsible({
  className,
  ...props
}: React.ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible
      data-slot="trace-collapsible"
      className={cn("flex w-full min-w-0 flex-col", className)}
      {...props}
    />
  )
}

function TraceCollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      className={cn(
        "flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1.5 rounded-full text-start text-muted-foreground outline-hidden hover:text-foreground focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring focus-visible:outline-solid",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon
        aria-hidden
        className="size-5 shrink-0 stroke-3 transition-[rotate] duration-300 ease-(--ease-release) group-data-panel-open/collapsible-trigger:rotate-90 rtl:not-group-data-panel-open/collapsible-trigger:rotate-180 motion-reduce:transition-none"
      />
    </CollapsibleTrigger>
  )
}

/** Hangs from a line below the badge of its step. */
function TraceCollapsibleContent({
  className,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent
      data-slot="trace-collapsible-content"
      className={cn(
        "mt-2 ms-[calc(--spacing(3.5)-1px)] border-s-2 border-border py-1 ps-[calc(--spacing(6)-1px)] text-base leading-relaxed wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
}

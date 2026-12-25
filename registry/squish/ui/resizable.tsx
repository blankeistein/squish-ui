"use client"

import { cn } from "cn"
import * as ResizablePrimitive from "react-resizable-panels"

function ResizablePanelGroup({
  className,
  ...props
}: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      // As wide as the grip, so all of it can be dragged.
      resizeTargetMinimumSize={{ coarse: 36, fine: 20 }}
      className={cn(
        "flex size-full",
        // Collapsing, and moving with the arrow keys, slides.
        "[&:not([data-resizing])>[data-panel]]:transition-[flex-grow] [&:not([data-resizing])>[data-panel]]:duration-200 [&:not([data-resizing])>[data-panel]]:ease-out motion-reduce:[&>[data-panel]]:transition-none!",
        className
      )}
      {...props}
    />
  )
}

function ResizablePanel(props: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

/** A line to drag. `withHandle` adds a grip, so people see that they can. */
function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & { withHandle?: boolean }) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        "group/resizable-handle relative z-10 flex shrink-0 items-center justify-center bg-border outline-hidden transition-colors duration-150 aria-[orientation=horizontal]:h-0.5 aria-[orientation=horizontal]:w-full aria-[orientation=vertical]:w-0.5",
        // Without a grip, the line itself gets thicker.
        "before:absolute before:rounded-full before:bg-primary before:opacity-0 before:transition-opacity aria-[orientation=horizontal]:before:inset-x-0 aria-[orientation=horizontal]:before:-inset-y-0.5 aria-[orientation=vertical]:before:-inset-x-0.5 aria-[orientation=vertical]:before:inset-y-0 data-[separator=active]:before:opacity-100 focus-visible:not-has-[>span]:before:bg-ring focus-visible:not-has-[>span]:before:opacity-100 data-[separator=hover]:not-has-[>span]:before:opacity-100",
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          data-slot="resizable-grip"
          // It lights up but does not drop: it has to stay on the line you drag.
          className="squish-edge relative flex shrink-0 items-center justify-center gap-[3px] rounded-full border-2 border-border bg-card transition-[box-shadow,background-color,border-color] duration-150 [--edge:var(--card-edge)] group-aria-[orientation=horizontal]/resizable-handle:h-5 group-aria-[orientation=horizontal]/resizable-handle:w-12 group-aria-[orientation=horizontal]/resizable-handle:flex-col group-aria-[orientation=vertical]/resizable-handle:h-12 group-aria-[orientation=vertical]/resizable-handle:w-5 group-data-[separator=active]/resizable-handle:border-primary group-data-[separator=active]/resizable-handle:bg-primary group-data-[separator=active]/resizable-handle:[--edge:var(--primary-edge)] group-data-[separator=disabled]/resizable-handle:opacity-50 group-data-[separator=hover]/resizable-handle:bg-accent group-focus-visible/resizable-handle:outline-3 group-focus-visible/resizable-handle:outline-offset-2 group-focus-visible/resizable-handle:outline-ring motion-reduce:transition-none"
        >
          {[0, 1].map((line) => (
            <span
              key={line}
              className="rounded-full bg-muted-foreground group-aria-[orientation=horizontal]/resizable-handle:h-0.5 group-aria-[orientation=horizontal]/resizable-handle:w-4 group-aria-[orientation=vertical]/resizable-handle:h-4 group-aria-[orientation=vertical]/resizable-handle:w-0.5 group-data-[separator=active]/resizable-handle:bg-primary-foreground"
            />
          ))}
        </span>
      )}
    </ResizablePrimitive.Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }

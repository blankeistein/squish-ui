"use client"

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "cn"

/** Give it a height. Add `<ScrollBar orientation="horizontal" />` to scroll sideways too. */
function ScrollArea({
  className,
  children,
  ...props
}: ScrollAreaPrimitive.Root.Props) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="size-full overscroll-contain rounded-[inherit] outline-none focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-solid focus-visible:outline-ring"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "group/scroll-bar flex touch-none p-1 select-none data-[orientation=horizontal]:h-5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:justify-center data-[orientation=vertical]:w-5 data-[orientation=vertical]:justify-center",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="rounded-full bg-input transition-[width,height,background-color] duration-200 ease-(--ease-release) group-hover/scroll-bar:bg-muted-foreground group-active/scroll-bar:bg-ring data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:min-w-10 data-[orientation=horizontal]:group-hover/scroll-bar:h-3 data-[orientation=horizontal]:group-active/scroll-bar:h-3 data-[orientation=vertical]:min-h-10 data-[orientation=vertical]:w-2 data-[orientation=vertical]:group-hover/scroll-bar:w-3 data-[orientation=vertical]:group-active/scroll-bar:w-3 motion-reduce:transition-none"
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }

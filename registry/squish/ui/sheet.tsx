"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

// Floats just off the sides of the screen, so its edge stays visible and the
// bounce never uncovers a gap.
const sides = {
  right:
    "inset-y-3 right-3 bottom-[calc(0.75rem+var(--depth))] w-[calc(100%-3.5rem)] max-w-sm data-ending-style:translate-x-16 data-starting-style:translate-x-16",
  left: "inset-y-3 left-3 bottom-[calc(0.75rem+var(--depth))] w-[calc(100%-3.5rem)] max-w-sm data-ending-style:-translate-x-16 data-starting-style:-translate-x-16",
  top: "inset-x-3 top-3 max-h-[calc(100dvh-5rem)] data-ending-style:-translate-y-16 data-starting-style:-translate-y-16",
  bottom:
    "inset-x-3 bottom-[calc(0.75rem+var(--depth))] max-h-[calc(100dvh-5rem)] data-ending-style:translate-y-16 data-starting-style:translate-y-16",
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: keyof typeof sides
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "squish-edge fixed z-50 flex flex-col gap-6 overflow-y-auto rounded-[calc(var(--radius)*1.5)] border-2 border-border bg-card p-6 text-card-foreground outline-none [--edge:var(--card-edge)]",
          "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
          "transition-[translate,opacity] duration-[380ms,140ms] ease-(--ease-squish) data-ending-style:opacity-0 data-ending-style:duration-140 data-ending-style:ease-in data-starting-style:opacity-0 motion-reduce:transition-none",
          sides[side],
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-4 right-4 text-muted-foreground"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-2 pr-10", className)}
      {...props}
    />
  )
}

/** Stays at the bottom, however little there is above it. */
function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-4 pb-(--depth)", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-2xl leading-tight font-extrabold", className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
}

"use client"

import * as React from "react"
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller"
import { cn } from "cn"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"

function MessageScrollerProvider({
  // The usual 8px, plus the 12px that each row reaches past its own content.
  scrollEdgeThreshold = 20,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>) {
  return (
    <MessageScrollerPrimitive.Provider
      scrollEdgeThreshold={scrollEdgeThreshold}
      {...props}
    />
  )
}

/** Fills its parent, so give the parent a height. */
function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerViewport({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport>) {
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      className={cn(
        "size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain rounded-[inherit] outline-none contain-content [scrollbar-color:var(--input)_transparent] [scrollbar-width:thin] focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-solid focus-visible:outline-ring data-autoscrolling:[scrollbar-color:transparent_transparent] data-pending-scroll:invisible",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content>) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-4 p-4", className)}
      {...props}
    />
  )
}

/** Wrap every row. Set `scrollAnchor` on the ones that start a new turn. */
function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item>) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        // Rows out of view are not drawn. The extra room keeps edges and
        // outlines from being cut off by that.
        "-m-3 min-w-0 shrink-0 p-3 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        className
      )}
      {...props}
    />
  )
}

/** Pops up when there is more to see. `className` goes to the box that places it. */
function MessageScrollerButton({
  direction = "end",
  className,
  children,
  variant = "outline",
  size = children ? "sm" : "icon-sm",
  ...props
}: Omit<
  React.ComponentProps<typeof MessageScrollerPrimitive.Button>,
  "render"
> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
  return (
    <MessageScrollerPrimitive.Button
      direction={direction}
      {...props}
      render={(buttonProps, { active }) => (
        <div
          data-slot="message-scroller-button"
          data-active={active}
          data-direction={direction}
          className={cn(
            "pointer-events-none absolute inset-x-0 z-10 flex justify-center transition-[translate,scale,opacity] duration-300 ease-(--ease-release) data-[active=false]:scale-75 data-[active=false]:opacity-0 data-[active=false]:duration-150 data-[active=false]:ease-out data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-6 data-[direction=start]:top-3 data-[direction=start]:data-[active=false]:-translate-y-6 *:data-[slot=button]:pointer-events-auto data-[direction=start]:[&_svg]:rotate-180 motion-reduce:transition-none",
            className
          )}
        >
          <Button {...buttonProps} variant={variant} size={size} />
        </div>
      )}
    >
      {children ?? (
        <>
          <ArrowDownIcon />
          <span className="sr-only">
            {direction === "end" ? "Scroll to end" : "Scroll to start"}
          </span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  )
}

export {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
}

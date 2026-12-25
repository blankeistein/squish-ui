"use client"

import { PreviewCard as HoverCardPrimitive } from "@base-ui/react/preview-card"
import { cn } from "cn"

function HoverCard({ ...props }: HoverCardPrimitive.Root.Props) {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />
}

/** A link. The card shows while the mouse or keyboard focus is on it. */
function HoverCardTrigger({
  className,
  delay = 400,
  ...props
}: HoverCardPrimitive.Trigger.Props) {
  return (
    <HoverCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      delay={delay}
      className={cn(
        "rounded-sm font-bold text-primary-text underline decoration-2 underline-offset-4 outline-none hover:decoration-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring",
        className
      )}
      {...props}
    />
  )
}

function HoverCardContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 10,
  ...props
}: HoverCardPrimitive.Popup.Props &
  Pick<
    HoverCardPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={12}
        className="isolate z-50"
      >
        <HoverCardPrimitive.Popup
          data-slot="hover-card-content"
          className={cn(
            "squish-edge flex w-80 max-w-(--available-width) origin-(--transform-origin) flex-col gap-3 rounded-[calc(var(--radius)*1.2)] border-2 border-border bg-popover p-4.5 text-popover-foreground outline-hidden [--edge:var(--card-edge)]",
            "transition-[scale,opacity] duration-[260ms,100ms] ease-(--ease-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-100 data-ending-style:ease-in data-starting-style:scale-85 data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </HoverCardPrimitive.Positioner>
    </HoverCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardContent, HoverCardTrigger }

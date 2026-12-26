"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { XIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/registry/squish/ui/button"

type TourStep = {
  /** What it is about: a selector or a ref. Without one the card is in the middle. */
  target?: string | React.RefObject<Element | null>
  title: React.ReactNode
  description?: React.ReactNode
  side?: "top" | "bottom" | "left" | "right"
}

const LABELS = { next: "Next", back: "Back", done: "Got it", close: "Skip the tour" }

function find(target: TourStep["target"]) {
  return (typeof target === "string" ? document.querySelector(target) : target?.current) ?? null
}

/** Shows people around, one thing at a time. The rest of the page goes dark. */
function Tour({
  steps,
  open,
  onOpenChange,
  onFinish,
  labels: ownLabels,
  padding = 8,
  className,
}: {
  steps: TourStep[]
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Runs when someone reaches the end, and not when they skip it. */
  onFinish?: () => void
  labels?: Partial<typeof LABELS>
  /** Room around the target, in pixels. */
  padding?: number
  className?: string
}) {
  const labels = { ...LABELS, ...ownLabels }
  const [index, setIndex] = React.useState(0)
  const [wasOpen, setWasOpen] = React.useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setIndex(0)
  }

  const step = steps[Math.min(index, steps.length - 1)]
  const isLast = index >= steps.length - 1
  const next = React.useRef<HTMLButtonElement>(null)
  const light = React.useRef<HTMLDivElement>(null)

  // Looked up when the card is placed, so the page may still change before that.
  const target = step?.target
  const anchor = React.useMemo(
    () => ({
      get contextElement() {
        return find(target) ?? undefined
      },
      getBoundingClientRect: () =>
        find(target)?.getBoundingClientRect() ??
        new DOMRect(window.innerWidth / 2, window.innerHeight / 2, 0, 0),
    }),
    [target]
  )

  // The light follows its target, wherever the page scrolls or moves it.
  React.useEffect(() => {
    if (!open) return
    const element = find(target)
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    element?.scrollIntoView({ block: "center", inline: "nearest", behavior: still ? "auto" : "smooth" })
    next.current?.focus({ preventScroll: true })

    let frame = 0
    function follow() {
      const spot = light.current
      if (spot) {
        const box = element?.getBoundingClientRect()
        const round = element ? parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0 : 0
        const at = box
          ? [box.left - padding, box.top - padding, box.width + padding * 2, box.height + padding * 2]
          : [window.innerWidth / 2, window.innerHeight / 2, 0, 0]
        const [left, top, width, height] = at.map((number) => `${number}px`)
        Object.assign(spot.style, { left, top, width, height, borderRadius: `${round + padding}px` })
      }
      frame = requestAnimationFrame(follow)
    }
    follow()
    return () => cancelAnimationFrame(frame)
  }, [open, target, padding])

  if (!step) return null

  return (
    <PopoverPrimitive.Root
      open={open}
      modal="trap-focus"
      onOpenChange={(value, details) => {
        // Only the keys and Escape end it, so a stray click does not.
        if (["outside-press", "focus-out"].includes(details.reason)) return
        onOpenChange(value)
      }}
    >
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Backdrop
          data-slot="tour-overlay"
          // A stray click leaves the focus on the card, so Enter still works.
          onMouseDown={(event) => event.preventDefault()}
          className="fixed inset-0 z-50 overflow-hidden transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
        >
          <div
            ref={light}
            data-slot="tour-light"
            className="absolute shadow-[0_0_0_200vmax_rgb(0_0_0/0.6)] ring-4 ring-primary transition-[left,top,width,height,border-radius] duration-300 ease-out motion-reduce:transition-none"
          />
        </PopoverPrimitive.Backdrop>
        <PopoverPrimitive.Positioner
          anchor={anchor}
          side={step.side ?? "bottom"}
          sideOffset={({ positioner }) => (target ? padding + 14 : -positioner.height / 2)}
          collisionPadding={16}
          className="isolate z-50 transition-[top,left,right,bottom,transform] duration-300 ease-out data-instant:transition-none motion-reduce:transition-none"
        >
          <PopoverPrimitive.Popup
            data-slot="tour-content"
            initialFocus={next}
            className={cn(
              "squish-edge flex w-80 max-w-(--available-width) origin-(--transform-origin) flex-col gap-4 rounded-[calc(var(--radius)*1.2)] border-2 border-border bg-popover p-5 text-popover-foreground outline-hidden [--edge:var(--card-edge)]",
              "transition-[scale,opacity] duration-[260ms,100ms] ease-(--ease-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-100 data-starting-style:scale-85 data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
            <div className="flex flex-col gap-1 pe-9">
              <PopoverPrimitive.Title
                data-slot="tour-title"
                className="text-xl leading-snug font-extrabold text-balance"
              >
                {step.title}
              </PopoverPrimitive.Title>
              {step.description && (
                <PopoverPrimitive.Description
                  data-slot="tour-description"
                  className="text-pretty text-muted-foreground"
                >
                  {step.description}
                </PopoverPrimitive.Description>
              )}
            </div>
            <PopoverPrimitive.Close
              aria-label={labels.close}
              render={<Button variant="ghost" size="icon-sm" className="absolute end-3 top-3" />}
            >
              <XIcon />
            </PopoverPrimitive.Close>
            <div className="flex items-center gap-3 pb-(--depth)">
              <span
                role="img"
                aria-label={`${index + 1} / ${steps.length}`}
                className="me-auto flex gap-1.5"
              >
                {steps.map((_, dot) => (
                  <span
                    key={dot}
                    className={cn(
                      "h-2.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                      dot === index ? "w-6 bg-primary" : "w-2.5 bg-secondary"
                    )}
                  />
                ))}
              </span>
              {index > 0 && (
                <Button variant="outline" size="sm" onClick={() => setIndex(index - 1)}>
                  {labels.back}
                </Button>
              )}
              <Button
                ref={next}
                size="sm"
                onClick={() => {
                  if (!isLast) return setIndex(index + 1)
                  onOpenChange(false)
                  onFinish?.()
                }}
              >
                {isLast ? labels.done : labels.next}
              </Button>
            </div>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Tour, type TourStep }

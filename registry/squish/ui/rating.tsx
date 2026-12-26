"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/** A quick tap still shows the full press for this long. */
const MIN_PRESS_MS = 90

const SHAPES = {
  star: "M12 2.8l2.75 5.75 6.3.83-4.62 4.36 1.16 6.24L12 16.95l-5.59 3.03 1.16-6.24-4.62-4.36 6.3-.83z",
  heart:
    "M12 20.2C7.2 16.6 3 13.2 3 8.9 3 6 5.1 4 7.6 4c1.8 0 3.4 1 4.4 2.7C13 5 14.6 4 16.4 4 18.9 4 21 6 21 8.9c0 4.3-4.2 7.7-9 11.3z",
}

const ratingVariants = cva(
  "relative inline-flex w-fit touch-pan-y rounded-(--radius) select-none [-webkit-tap-highlight-color:transparent] not-data-pointer:has-[:focus-visible]:outline-3 not-data-pointer:has-[:focus-visible]:outline-offset-4 not-data-pointer:has-[:focus-visible]:outline-ring not-data-pointer:has-[:focus-visible]:outline-solid",
  {
    variants: {
      size: {
        sm: "[--d:2px] *:data-[slot=rating-item]:size-7",
        default: "[--d:var(--depth-sm)] *:data-[slot=rating-item]:size-12",
        lg: "[--d:var(--depth-sm)] *:data-[slot=rating-item]:size-15",
      },
      icon: {
        star: "[--fill-edge:var(--primary-edge)] [--fill:var(--primary)]",
        heart: "[--fill-edge:var(--destructive-edge)] [--fill:var(--destructive)]",
      },
    },
    defaultVariants: { size: "default", icon: "star" },
  }
)

function Shape({ icon, className, ...props }: React.ComponentProps<"svg"> & { icon: keyof typeof SHAPES }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn(
        "absolute inset-[6%] size-[88%] overflow-visible stroke-2 [stroke-linejoin:round]",
        className
      )}
      {...props}
    >
      <path d={SHAPES[icon]} />
    </svg>
  )
}

/**
 * Press a star, or slide over them. Name it with a label for its `id`, or with
 * `aria-label`.
 */
function Rating({
  className,
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  max = 5,
  step = 1,
  size = "default",
  icon = "star",
  readOnly = false,
  disabled = false,
  getValueText = (value, max) => `${value} of ${max}`,
  id,
  name,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  /** Use 0.5 for halves. */
  step?: number
  size?: VariantProps<typeof ratingVariants>["size"]
  icon?: keyof typeof SHAPES
  readOnly?: boolean
  disabled?: boolean
  /** What a screen reader says for a value. */
  getValueText?: (value: number, max: number) => string
  name?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [pressed, setPressed] = React.useState<number | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const drag = React.useRef<{ from: number; last: number; at: number } | null>(null)
  const timer = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const fixed = readOnly || disabled
  const shown = hovered ?? value

  function change(next: number, root: HTMLElement | null) {
    if (next === value) return
    setInner(next)
    onValueChange?.(next)
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // The new ones pop up, one after another.
    const first = Math.floor(value)
    root.querySelectorAll("[data-slot=rating-item]").forEach((item, index) => {
      if (index < first || index >= next) return
      item.firstElementChild?.animate(
        [{ scale: 1 }, { scale: 1.3, rotate: "-8deg", offset: 0.35 }, { scale: 0.94, rotate: "3deg", offset: 0.7 }, { scale: 1 }],
        { duration: 380, delay: (index - first) * 45, easing: "ease-out" }
      )
    })
  }

  function valueAt(event: React.PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    let part = (event.clientX - box.left) / box.width
    if (getComputedStyle(event.currentTarget).direction === "rtl") part = 1 - part
    const steps = Math.ceil((part * max) / step)
    return Math.min(max, Math.max(0, Number((steps * step).toFixed(4))))
  }

  function release(event: React.PointerEvent<HTMLElement>, undo: boolean) {
    if (!drag.current) return
    // The page scrolled instead, so it was not meant for the stars.
    if (undo) change(drag.current.from, event.currentTarget)
    const left = MIN_PRESS_MS - (performance.now() - drag.current.at)
    drag.current = null
    timer.current = window.setTimeout(() => setPressed(null), Math.max(0, left))
  }

  return (
    <div
      data-slot="rating"
      data-disabled={disabled ? "" : undefined}
      role={readOnly ? "img" : undefined}
      aria-label={readOnly ? [ariaLabel, getValueText(value, max)].filter(Boolean).join(": ") : undefined}
      className={cn(
        ratingVariants({ size, icon }),
        fixed ? "touch-auto" : "cursor-pointer",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
      {...props}
      {...(!fixed && {
        // Keeps the focus on the input below.
        onMouseDown: (event: React.MouseEvent) => event.preventDefault(),
        onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => {
          props.onPointerDown?.(event)
          if (event.button !== 0) return
          const next = valueAt(event)
          window.clearTimeout(timer.current)
          event.currentTarget.setPointerCapture(event.pointerId)
          // The outline is only for the keyboard.
          event.currentTarget.dataset.pointer = ""
          inputRef.current?.focus({ preventScroll: true })
          drag.current = { from: value, last: next, at: performance.now() }
          setHovered(null)
          setPressed(Math.ceil(next) - 1)
          change(next, event.currentTarget)
        },
        onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
          props.onPointerMove?.(event)
          const next = valueAt(event)
          if (!drag.current) {
            if (event.pointerType === "mouse") setHovered(next)
          } else if (next !== drag.current.last) {
            drag.current.last = next
            setPressed(Math.ceil(next) - 1)
            change(next, event.currentTarget)
          }
        },
        onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => {
          props.onPointerUp?.(event)
          release(event, false)
        },
        onPointerCancel: (event: React.PointerEvent<HTMLDivElement>) => {
          props.onPointerCancel?.(event)
          release(event, true)
        },
        onPointerLeave: (event: React.PointerEvent<HTMLDivElement>) => {
          props.onPointerLeave?.(event)
          setHovered(null)
        },
      })}
    >
      {!readOnly && (
        // A slider for the keyboard, screen readers and forms.
        <input
          ref={inputRef}
          type="range"
          id={id}
          name={name}
          min={0}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
          aria-valuetext={getValueText(value, max)}
          onKeyDown={(event) => delete event.currentTarget.parentElement?.dataset.pointer}
          onBlur={(event) => delete event.currentTarget.parentElement?.dataset.pointer}
          onChange={(event) =>
            change(event.target.valueAsNumber, event.target.parentElement)
          }
          className="pointer-events-none absolute inset-0 size-full opacity-0"
        />
      )}
      {Array.from({ length: max }, (_, index) => {
        const part = Math.min(1, Math.max(0, shown - index))
        return (
          <span
            key={index}
            data-slot="rating-item"
            data-press={pressed === index ? "down" : ""}
            className="group/rating-item pointer-events-none relative"
          >
            <span
              className={cn(
                "absolute inset-0 block transition-[translate] duration-[340ms] ease-(--ease-release) motion-reduce:transition-none",
                "group-data-[press=down]/rating-item:translate-y-(--d) group-data-[press=down]/rating-item:transition-none",
                // The edge below each star. It is gone while pressed.
                "[&>svg]:drop-shadow-[0_var(--d)_0_var(--e)] group-data-[press=down]/rating-item:[&>svg]:drop-shadow-none"
              )}
            >
              <Shape
                icon={icon}
                className={cn(
                  "[--e:var(--input)]",
                  readOnly ? "fill-secondary stroke-secondary [--e:var(--secondary-edge)]" : "fill-card stroke-input"
                )}
              />
              {part > 0 && (
                <Shape
                  icon={icon}
                  data-part={part < 1 ? "" : undefined}
                  style={{ "--cut": `${(1 - part) * 100}%` } as React.CSSProperties}
                  className="fill-(--fill) stroke-(--fill) [--e:var(--fill-edge)] data-part:[clip-path:inset(-9px_var(--cut)_-9px_-9px)] rtl:data-part:[clip-path:inset(-9px_-9px_-9px_var(--cut))]"
                />
              )}
            </span>
          </span>
        )
      })}
    </div>
  )
}

export { Rating }

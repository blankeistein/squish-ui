"use client"

import * as React from "react"
import { GripVerticalIcon } from "lucide-react"
import { cn } from "cn"

import { useReorder } from "@/registry/squish/ui/use-reorder"

const ListContext = React.createContext<{
  grab: (event: React.PointerEvent<HTMLElement>, value: string) => void
  step: (event: React.KeyboardEvent<HTMLElement>, value: string, label: string) => void
  hintId: string
} | null>(null)

const ItemContext = React.createContext({ value: "", label: "" })

/** The nearest thing around it that scrolls. */
function scrollerOf(element: HTMLElement) {
  for (let node = element.parentElement; node; node = node.parentElement)
    if (
      node.scrollHeight > node.clientHeight &&
      /auto|scroll/.test(getComputedStyle(node).overflowY) &&
      node !== document.body
    )
      return node
  return document.documentElement
}

/**
 * Rows you put in order, by dragging the handle or with the arrow keys. `value`
 * is the order. Show a `SortableItem` for each of them, with the same `key`.
 */
function SortableList({
  className,
  value,
  onValueChange,
  hint = "Use the up and down arrow keys to move it.",
  getMovedText = (label, place, count) => `${label}, now ${place} of ${count}`,
  children,
  ...props
}: Omit<React.ComponentProps<"ul">, "onChange"> & {
  value: string[]
  onValueChange: (value: string[]) => void
  /** What screen readers say about the handles. */
  hint?: string
  /** What screen readers say after a move with the keyboard. */
  getMovedText?: (label: string, place: number, count: number) => string
}) {
  const listRef = React.useRef<HTMLUListElement>(null)
  const held = React.useRef(false)
  const stop = React.useRef<(() => void) | null>(null)
  const hintId = React.useId()
  const [said, setSaid] = React.useState("")
  const [, settle] = React.useReducer((count: number) => count + 1, 0)

  useReorder(listRef, held)
  React.useEffect(() => () => stop.current?.(), [])

  function move(item: string, to: number) {
    const next = value.filter((other) => other !== item)
    next.splice(to, 0, item)
    if (next.some((other, index) => other !== value[index])) onValueChange(next)
  }

  function step(event: React.KeyboardEvent<HTMLElement>, item: string, label: string) {
    const from = value.indexOf(item)
    const to = { ArrowUp: from - 1, ArrowDown: from + 1, Home: 0, End: value.length - 1 }[event.key]
    if (to === undefined || held.current) return
    event.preventDefault()
    if (to < 0 || to >= value.length || to === from) return
    move(item, to)
    setSaid(getMovedText(label, to + 1, value.length))
  }

  function grab(event: React.PointerEvent<HTMLElement>, item: string) {
    const list = listRef.current
    const row = event.currentTarget.closest<HTMLElement>("[data-slot=sortable-item]")
    if (event.button !== 0 || held.current || !list || !row) return
    // Read once: nothing changes place until you let go.
    const rows = Array.from(list.children) as HTMLElement[]
    const tops = rows.map((other) => other.offsetTop)
    const heights = rows.map((other) => other.offsetHeight)
    const from = rows.indexOf(row)
    const room =
      from + 1 < rows.length
        ? tops[from + 1] - tops[from]
        : from > 0
          ? tops[from] + heights[from] - tops[from - 1] - heights[from - 1]
          : 0
    const last = rows.length - 1
    const scroller = scrollerOf(list)
    const id = event.pointerId
    const grabbedAt = event.clientY - list.getBoundingClientRect().top
    let pointerY = event.clientY
    let to = from
    let frame = 0

    held.current = true
    row.dataset.dragging = ""
    list.dataset.dragging = ""

    function follow() {
      const edge = 56
      const view =
        scroller === document.documentElement
          ? { top: 0, bottom: window.innerHeight }
          : scroller.getBoundingClientRect()
      const past = Math.min(pointerY - view.top - edge, 0) + Math.max(pointerY - view.bottom + edge, 0)
      const { top } = list!.getBoundingClientRect()

      // It goes no further than the first and the last place.
      const wanted = pointerY - top - grabbedAt
      const by = Math.min(
        Math.max(wanted, tops[0] - tops[from] - 8),
        tops[last] + heights[last] - tops[from] - heights[from] + 8
      )
      if (past && Math.abs(wanted - by) < 1) scroller.scrollBy(0, past / 5)

      const start = tops[from] + by
      const end = start + heights[from]
      to = from
      // Another row makes room as soon as you are over its middle.
      rows.forEach((other, index) => {
        const middle = tops[index] + heights[index] / 2
        if (index < from && start < middle) to = Math.min(to, index)
        if (index > from && end > middle) to = Math.max(to, index)
      })
      rows.forEach((other, index) => {
        if (index === from) other.style.translate = `0 ${by}px`
        else if (index > from && index <= to) other.style.translate = `0 ${-room}px`
        else if (index < from && index >= to) other.style.translate = `0 ${room}px`
        else if (other.style.translate) other.style.translate = "0 0px"
      })
      frame = requestAnimationFrame(follow)
    }

    function end(keep: boolean) {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onCancel)
      window.removeEventListener("keydown", onKey, true)
      stop.current = null
      held.current = false
      delete row!.dataset.dragging
      delete list!.dataset.dragging
      if (keep) latest.current(item, to)
      settle()
    }
    function onMove(moved: PointerEvent) {
      if (moved.pointerId === id) pointerY = moved.clientY
    }
    function onUp(up: PointerEvent) {
      if (up.pointerId === id) end(true)
    }
    function onCancel(cancelled: PointerEvent) {
      if (cancelled.pointerId === id) end(false)
    }
    function onKey(pressed: KeyboardEvent) {
      if (pressed.key !== "Escape") return
      pressed.preventDefault()
      pressed.stopPropagation()
      end(false)
    }

    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onCancel)
    window.addEventListener("keydown", onKey, true)
    stop.current = () => end(false)
    frame = requestAnimationFrame(follow)
  }

  // Dragging takes a while, and the order may have changed since it began.
  const latest = React.useRef(move)
  React.useLayoutEffect(() => {
    latest.current = move
  })

  return (
    <ListContext.Provider value={{ grab, step, hintId }}>
      <ul
        ref={listRef}
        data-slot="sortable-list"
        className={cn(
          "group/sortable-list relative flex w-full flex-col data-dragging:select-none gap-[calc(var(--depth)+0.5rem)]",
          className
        )}
        {...props}
      >
        {children}
      </ul>
      <span id={hintId} hidden>
        {hint}
      </span>
      <span role="status" className="sr-only">
        {said}
      </span>
    </ListContext.Provider>
  )
}

/** One row. `label` is what screen readers call it. */
function SortableItem({
  className,
  value,
  label,
  ...props
}: React.ComponentProps<"li"> & {
  value: string
  label: string
}) {
  return (
    <ItemContext.Provider value={{ value, label }}>
      <li
        data-slot="sortable-item"
        className={cn(
          "squish-edge relative flex min-h-16 items-center gap-3 rounded-(--radius) border-2 border-border bg-card py-2.5 ps-2 pe-4 font-bold text-card-foreground [--edge:var(--card-edge)]",
          "transition-[scale,box-shadow,border-color] duration-300 ease-(--ease-release) motion-reduce:transition-none",
          // The others make room. The one you hold follows your finger at once.
          "group-data-dragging/sortable-list:not-data-dragging:transition-[translate] motion-reduce:group-data-dragging/sortable-list:not-data-dragging:transition-none",
          "data-dragging:z-10 data-dragging:scale-[1.03] data-dragging:border-primary data-dragging:shadow-[0_calc(var(--depth)*2)_0_var(--primary-edge)]",
          className
        )}
        {...props}
      />
    </ItemContext.Provider>
  )
}

/** The part you drag, so the rest of a row can still be pressed or scrolled. */
function SortableHandle({
  className,
  children,
  moveLabel = "Move",
  ...props
}: React.ComponentProps<"button"> & {
  /** What screen readers say before the name of the row. */
  moveLabel?: string
}) {
  const list = React.useContext(ListContext)
  const { value, label } = React.useContext(ItemContext)

  return (
    <button
      type="button"
      data-slot="sortable-handle"
      aria-label={`${moveLabel} ${label}`}
      aria-describedby={list?.hintId}
      onPointerDown={(event) => list?.grab(event, value)}
      onKeyDown={(event) => list?.step(event, value, label)}
      className={cn(
        "grid size-11 shrink-0 cursor-grab touch-none place-items-center rounded-[calc(var(--radius)*0.6)] text-muted-foreground outline-none select-none [-webkit-touch-callout:none] group-data-dragging/sortable-list:cursor-grabbing hover:bg-accent hover:text-accent-foreground focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_.lucide]:stroke-[2.75] [&_svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    >
      {children ?? <GripVerticalIcon />}
    </button>
  )
}

export { SortableHandle, SortableItem, SortableList }

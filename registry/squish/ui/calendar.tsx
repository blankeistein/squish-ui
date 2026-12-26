"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { cn } from "cn"
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import {
  Day as DayPickerDay,
  DayButton as DayPickerDayButton,
  DayPicker,
  type CustomComponents,
} from "react-day-picker"

import { Button, buttonVariants } from "@/registry/squish/ui/button"
import { startPress } from "@/registry/squish/ui/pressable"

type PartProps<Name extends keyof CustomComponents> = React.ComponentProps<
  CustomComponents[Name]
>

function CalendarRoot({ rootRef, ...props }: PartProps<"Root">) {
  return <div data-slot="calendar" ref={rootRef} {...props} />
}

function CalendarChevron({ orientation, className }: PartProps<"Chevron">) {
  if (orientation === "left")
    return <ChevronLeftIcon className={cn("rtl:rotate-180", className)} />
  if (orientation === "right")
    return <ChevronRightIcon className={cn("rtl:rotate-180", className)} />
  return <ChevronDownIcon className={className} />
}

function CalendarNavButton({
  onPointerDown,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      {...props}
    />
  )
}

/** Tells the band behind a range where it starts and ends. */
function CalendarDay(props: PartProps<"Day">) {
  const { range_start: start, range_end: end, range_middle: middle } = props.modifiers

  return (
    <DayPickerDay
      data-range={
        start === end ? (middle ? "middle" : undefined) : start ? "start" : "end"
      }
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  modifiers,
  onPointerDown,
  ...props
}: PartProps<"DayButton">) {
  const inRange = modifiers.range_middle && !modifiers.range_start && !modifiers.range_end

  return (
    <DayPickerDayButton
      data-slot="calendar-day"
      data-press=""
      data-chosen={(modifiers.selected && !inRange) || undefined}
      data-today={modifiers.today || undefined}
      modifiers={modifiers}
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(
        // Every day is a key. Its edge only shows once you choose it.
        "squish flex size-(--cell-size) cursor-pointer items-center justify-center rounded-[calc(var(--radius)*0.75)] text-base font-bold tabular-nums outline-none select-none [--depth:var(--depth-sm)] [--edge:transparent]",
        "hover:bg-accent focus-visible:z-10 focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-ring data-[press=down]:bg-secondary",
        "data-chosen:bg-primary data-chosen:text-primary-foreground data-chosen:[--edge:var(--primary-edge)]",
        // A dot marks today.
        "data-today:after:absolute data-today:after:bottom-1 data-today:after:size-1.5 data-today:after:rounded-full data-today:after:bg-primary data-today:data-chosen:after:bg-current",
        "disabled:pointer-events-none aria-disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

// Defined once, so changing the month keeps the focus and the press animation.
const calendarComponents = {
  Root: CalendarRoot,
  Chevron: CalendarChevron,
  PreviousMonthButton: CalendarNavButton,
  NextMonthButton: CalendarNavButton,
  Day: CalendarDay,
  DayButton: CalendarDayButton,
}

/** Set `mode` to `single`, `multiple` or `range`. Put it in a Card, or use DatePicker. */
function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  fixedWeeks = showOutsideDays,
  buttonVariant = "outline",
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const navButton = cn(
    buttonVariants({ variant: buttonVariant, size: "icon-sm" }),
    "h-[calc(var(--caption-size)-0.25rem)] w-[calc(var(--caption-size)-0.25rem+var(--depth-sm))] [--depth:var(--depth-sm)] aria-disabled:pointer-events-none aria-disabled:opacity-50"
  )

  const rtl = useDirection() === "rtl"

  const root = cn(
    // On phones the days follow the width of the screen.
    "w-fit [--caption-size:2.5rem] [--cell-size:min(2.75rem,10.5vw)]",
    className
  )

  return (
    // Today depends on the clock, which Next.js wants to wait for when it prerenders.
    <React.Suspense
      fallback={
        <div data-slot="calendar" className={root}>
          <div className="h-[calc(var(--cell-size)*6+7rem)] w-[calc(var(--cell-size)*7)]" />
        </div>
      }
    >
      <DayPicker
        // Turns the arrow keys around too.
        dir={rtl ? "rtl" : undefined}
        showOutsideDays={showOutsideDays}
        // Always six rows, so the height stays the same from month to month.
        fixedWeeks={fixedWeeks}
        className={root}
        classNames={{
          months: "relative flex flex-col gap-6 md:flex-row",
          month: "flex flex-col gap-2",
          nav: "pointer-events-none absolute inset-x-0 top-0 z-10 flex h-(--caption-size) items-center justify-between *:pointer-events-auto",
          button_previous: navButton,
          button_next: navButton,
          month_caption: "flex h-(--caption-size) items-center justify-center px-12",
          caption_label:
            "flex items-center gap-1 text-lg font-extrabold select-none [&_svg]:size-4 [&_svg]:stroke-3 [&_svg]:text-muted-foreground",
          dropdowns: "flex items-center justify-center gap-1.5",
          dropdown_root:
            "relative rounded-[calc(var(--radius)*0.5)] px-2 py-1 hover:bg-accent has-focus-visible:outline-3 has-focus-visible:outline-solid has-focus-visible:outline-ring",
          dropdown: "absolute inset-0 cursor-pointer bg-popover text-popover-foreground opacity-0",
          month_grid: "border-separate border-spacing-x-0 border-spacing-y-1",
          weekday: "h-8 text-sm font-bold text-muted-foreground select-none",
          week_number_header: "w-(--cell-size)",
          week_number:
            "size-(--cell-size) text-center text-sm font-bold text-muted-foreground tabular-nums",
          day: cn(
            "p-0 text-center",
            "data-[range=middle]:bg-secondary data-[range=middle]:text-secondary-foreground data-[range=middle]:first:rounded-s-[calc(var(--radius)*0.75)] data-[range=middle]:last:rounded-e-[calc(var(--radius)*0.75)]",
            "data-[range=end]:bg-linear-to-l data-[range=end]:first:bg-none data-[range=start]:bg-linear-to-r data-[range=start]:last:bg-none data-range:from-transparent data-range:from-50% data-range:to-secondary data-range:to-50% rtl:data-[range=end]:bg-linear-to-r rtl:data-[range=start]:bg-linear-to-l"
          ),
          outside: "opacity-45",
          disabled: "opacity-35",
          hidden: "invisible",
          footer: "pt-3 text-center text-sm text-muted-foreground",
          ...classNames,
        }}
        components={{ ...calendarComponents, ...components }}
        {...props}
      />
    </React.Suspense>
  )
}

export { Calendar, CalendarDayButton }

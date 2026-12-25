"use client"

import * as React from "react"
import { cn } from "cn"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { Button } from "@/registry/squish/ui/button"
import { Calendar } from "@/registry/squish/ui/calendar"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/squish/ui/drawer"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/squish/ui/popover"
import { startPress } from "@/registry/squish/ui/pressable"

const PHONE = "(width < 48rem)"

function subscribeToPhone(onChange: () => void) {
  const query = window.matchMedia(PHONE)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function useIsPhone() {
  return React.useSyncExternalStore(
    subscribeToPhone,
    () => window.matchMedia(PHONE).matches,
    () => false
  )
}

/** The date as year-month-day, the way a native date input sends it. */
function toFormValue(date: Date) {
  const pad = (number: number, length = 2) => String(number).padStart(length, "0")
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function toText(value: Date | DateRange | undefined, locale: string) {
  if (!value) return
  if (value instanceof Date)
    return value.toLocaleDateString(locale, { dateStyle: "long" })
  if (!value.from) return

  const format = new Intl.DateTimeFormat(locale, { dateStyle: "medium" })
  return value.to
    ? format.formatRange(value.from, value.to)
    : `${format.format(value.from)} –`
}

type ValueProps<Mode, Value> = Mode & {
  value?: Value
  defaultValue?: Value
  onValueChange?: (value: Value | undefined) => void
}

type DatePickerProps = Omit<
  React.ComponentProps<"button">,
  "value" | "defaultValue" | "children" | "title"
> & {
  placeholder?: string
  /** Names the calendar. On phones it is the heading of the sheet. */
  title?: string
  /** The button that closes the sheet on phones. */
  doneLabel?: string
  locale?: React.ComponentProps<typeof Calendar>["locale"]
  /** Everything else for the calendar, such as the days nobody can choose. */
  calendarProps?: Omit<
    React.ComponentProps<typeof Calendar>,
    "mode" | "selected" | "onSelect" | "required" | "locale"
  >
} & (
    | ValueProps<{ mode?: "single" }, Date>
    | ValueProps<{ mode: "range" }, DateRange>
  )

/** Opens next to the field on a computer, and as a bottom sheet on a phone. */
function DatePicker(props: DatePickerProps) {
  const {
    mode = "single",
    value: valueProp,
    defaultValue,
    onValueChange,
    placeholder = mode === "range" ? "Pick your days" : "Pick a day",
    title = placeholder,
    doneLabel = "Done",
    locale,
    calendarProps,
    name,
    disabled,
    className,
    onPointerDown,
    "aria-describedby": describedBy,
    ...triggerProps
  } = props

  const isPhone = useIsPhone()
  const textId = React.useId()
  const [open, setOpen] = React.useState(false)
  const [ownValue, setOwnValue] = React.useState<Date | DateRange | undefined>(
    defaultValue
  )
  const value = "value" in props ? valueProp : ownValue
  const text = toText(value, locale?.code ?? "en-US")
  const dates = value instanceof Date ? [value] : [value?.from, value?.to]

  function change(next: Date | DateRange | undefined) {
    setOwnValue(next)
    ;(onValueChange as ((value: typeof next) => void) | undefined)?.(next)
    // A phone has a button for this, so you can see what you chose first.
    if (!isPhone && (next instanceof Date || next?.to)) setOpen(false)
  }

  const shared = {
    defaultMonth: dates[0],
    ...calendarProps,
    locale,
    autoFocus: !isPhone,
    required: true as const,
    className: cn(
      // On a phone the days fill the whole width of the sheet.
      isPhone &&
        "-mx-2 self-center [--caption-size:3rem] [--cell-size:min(3.5rem,(100vw-3.75rem)/7)] **:data-[slot=calendar-day]:text-lg",
      calendarProps?.className
    ),
  }
  const calendar =
    mode === "range" ? (
      <Calendar
        {...shared}
        mode="range"
        resetOnSelect
        selected={value as DateRange | undefined}
        onSelect={change}
      />
    ) : (
      <Calendar
        {...shared}
        mode="single"
        selected={value as Date | undefined}
        onSelect={change}
      />
    )

  const trigger = {
    ...triggerProps,
    disabled,
    "data-slot": "date-picker-trigger",
    "data-press": "",
    "data-placeholder": text ? undefined : "",
    // A label replaces what is inside a button, so the date is read out as well.
    "aria-describedby": cn(textId, describedBy),
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      startPress(event)
      onPointerDown?.(event)
    },
    className: cn(
      "squish flex h-12 w-full cursor-pointer items-center gap-3 rounded-(--radius) border-2 border-input bg-card px-4 text-left text-base font-bold text-card-foreground outline-none select-none [--edge:var(--input)] [--squish-x:1.01] hover:bg-accent",
      "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
      // Stays pushed in for as long as the calendar is open.
      "data-popup-open:squish-latched data-popup-open:border-ring data-popup-open:[--edge:var(--ring)]",
      "data-placeholder:text-muted-foreground",
      "aria-invalid:border-destructive aria-invalid:[--edge:var(--destructive)]",
      "disabled:pointer-events-none disabled:opacity-50",
      className
    ),
    children: (
      <>
        <CalendarIcon className="pointer-events-none size-5 shrink-0 stroke-[2.75] text-muted-foreground" />
        <span id={textId} className="min-w-0 flex-1 truncate" suppressHydrationWarning>
          {text ?? placeholder}
        </span>
      </>
    ),
  }

  return (
    <>
      {isPhone ? (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger {...trigger} />
          <DrawerContent>
            <DrawerTitle className="text-center">{title}</DrawerTitle>
            {calendar}
            <DrawerFooter>
              <DrawerClose render={<Button size="lg" />}>{doneLabel}</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ) : (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger {...trigger} />
          <PopoverContent className="w-auto" align="start" aria-label={title}>
            {calendar}
          </PopoverContent>
        </Popover>
      )}
      {name &&
        dates.map(
          (date, index) =>
            date && (
              <input
                key={index}
                type="hidden"
                name={name}
                value={toFormValue(date)}
                disabled={disabled}
              />
            )
        )}
    </>
  )
}

export { DatePicker }

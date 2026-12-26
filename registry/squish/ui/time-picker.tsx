"use client"

import * as React from "react"
import { ClockIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/registry/squish/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/squish/ui/drawer"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/squish/ui/popover"
import { startPress } from "@/registry/squish/ui/pressable"
import { useIsPhone } from "@/registry/squish/ui/use-phone"

const pad = (number: number) => String(number).padStart(2, "0")

function parse(time: string | undefined) {
  const [, hour, minute] = time?.match(/^(\d{1,2}):(\d{2})/) ?? []
  return hour === undefined ? undefined : { hour: Number(hour) % 24, minute: Number(minute) % 60 }
}

const at = (hour: number, minute = 0) => new Date(2000, 0, 1, hour, minute)

type Option = { value: number; text: string }

/** A column you spin. The one in the middle is chosen. */
function TimeWheel({
  label,
  options,
  value,
  onValueChange,
  className,
}: {
  label: string
  options: Option[]
  value: number
  onValueChange: (value: number) => void
  className?: string
}) {
  const id = React.useId()
  const ref = React.useRef<HTMLDivElement>(null)
  const typed = React.useRef({ text: "", at: 0 })
  const index = Math.max(
    options.findIndex((option) => option.value === value),
    0
  )
  // Where it stands, or is heading. While you spin it is not ours to move.
  const target = React.useRef(-1)

  const rowHeight = () => ref.current!.scrollHeight - ref.current!.clientHeight

  const scrollTo = React.useCallback(
    (to: number, smooth: boolean) => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      target.current = to
      ref.current?.scrollTo({
        top: (rowHeight() / Math.max(options.length - 1, 1)) * to,
        behavior: smooth && !still ? "smooth" : "instant",
      })
    },
    [options.length]
  )

  React.useLayoutEffect(() => {
    if (target.current !== index) scrollTo(index, target.current >= 0)
  }, [index, scrollTo])

  function choose(to: number) {
    const next = Math.min(Math.max(to, 0), options.length - 1)
    scrollTo(next, true)
    if (options[next].value !== value) onValueChange(options[next].value)
  }

  /** A wheel you spin yourself chooses what passes the middle. */
  function spin() {
    const element = ref.current!
    const now = Math.round((element.scrollTop / rowHeight()) * (options.length - 1))
    if (now === target.current) spinning.current = true
    if (!spinning.current || !options[now]) return
    target.current = now
    if (options[now].value !== value) onValueChange(options[now].value)
  }
  const spinning = React.useRef(true)

  function onKeyDown(event: React.KeyboardEvent) {
    const to = {
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      PageUp: index - 5,
      PageDown: index + 5,
      Home: 0,
      End: options.length - 1,
    }[event.key]
    if (to !== undefined) {
      event.preventDefault()
      spinning.current = false
      choose(to)
    } else if (/^[0-9a-z]$/i.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
      // Typing 4 and 5 goes to 45.
      const now = event.timeStamp
      const text = (now - typed.current.at < 900 ? typed.current.text : "") + event.key.toLowerCase()
      const find = (search: string) =>
        options.findIndex(
          (option) =>
            (/^\d+$/.test(search) && Number(option.text) === Number(search)) ||
            option.text.toLowerCase().startsWith(search)
        )
      const found = find(text) >= 0 ? text : event.key.toLowerCase()
      typed.current = { text: found, at: now }
      if (find(found) >= 0) {
        spinning.current = false
        choose(find(found))
      }
    }
  }

  return (
    <div
      ref={ref}
      role="listbox"
      tabIndex={0}
      aria-label={label}
      aria-activedescendant={`${id}-${index}`}
      data-slot="time-wheel"
      data-base-ui-swipe-ignore=""
      onKeyDown={onKeyDown}
      onScroll={spin}
      onWheel={() => (spinning.current = true)}
      onPointerDown={() => (spinning.current = true)}
      className={cn(
        "relative h-(--wheel) w-18 snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-[calc(var(--radius)*0.7)] py-[calc((var(--wheel)-var(--row))/2)] outline-none [scrollbar-width:none] focus-visible:outline-3 focus-visible:outline-solid focus-visible:-outline-offset-3 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {options.map((option, place) => (
        <div
          key={option.value}
          id={`${id}-${place}`}
          role="option"
          aria-selected={place === index}
          onClick={() => {
            spinning.current = false
            choose(place)
          }}
          className={cn(
            "grid h-(--row) cursor-pointer snap-center place-items-center text-2xl font-extrabold text-muted-foreground tabular-nums transition-[scale,color] duration-150 select-none hover:text-foreground motion-reduce:transition-none",
            // Further away is smaller, as on a real wheel.
            place === index ? "scale-120 font-black text-primary-foreground hover:text-primary-foreground" : Math.abs(place - index) > 1 && "scale-85"
          )}
        >
          {option.text}
        </div>
      ))}
    </div>
  )
}

type TimePickerProps = Omit<
  React.ComponentProps<"button">,
  "value" | "defaultValue" | "children" | "title"
> & {
  /** The time as hours and minutes, such as 07:30 or 19:30. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Where the wheels stand while there is no time yet. */
  startAt?: string
  minuteStep?: number
  /** With AM and PM. Follows the language if you leave it out. */
  hour12?: boolean
  /** A language, such as en-GB or id. */
  locale?: string
  placeholder?: string
  /** Names the wheels. On phones it is the heading of the sheet. */
  title?: string
  doneLabel?: string
  hourLabel?: string
  minuteLabel?: string
  periodLabel?: string
}

/** Opens next to the field on a computer, and as a bottom sheet on a phone. */
function TimePicker(props: TimePickerProps) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    startAt = "09:00",
    minuteStep = 5,
    hour12: hour12Prop,
    locale = "en-US",
    placeholder = "Pick a time",
    title = placeholder,
    doneLabel = "Done",
    hourLabel = "Hour",
    minuteLabel = "Minute",
    periodLabel = "AM or PM",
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
  const [ownValue, setOwnValue] = React.useState(defaultValue)
  const value = "value" in props ? valueProp : ownValue
  const chosen = parse(value)
  const time = chosen ?? parse(startAt) ?? { hour: 9, minute: 0 }

  const hour12 =
    hour12Prop ?? new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12 ?? false
  const format = new Intl.DateTimeFormat(locale, {
    hour: hour12 ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: hour12 ? "h12" : "h23",
  })
  const afternoon = time.hour >= 12
  const text = chosen && format.format(at(chosen.hour, chosen.minute))

  const hours: Option[] = Array.from({ length: hour12 ? 12 : 24 }, (_, hour) => ({
    value: hour,
    text: hour12 ? String(hour || 12) : pad(hour),
  }))
  const minutes: Option[] = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, index) => ({
    value: index * minuteStep,
    text: pad(index * minuteStep),
  }))
  // A time between two steps stays as it is until you spin the wheel.
  if (!minutes.some((option) => option.value === time.minute)) {
    minutes.push({ value: time.minute, text: pad(time.minute) })
    minutes.sort((one, other) => one.value - other.value)
  }
  const periods: Option[] = [0, 12].map((hour) => ({
    value: hour,
    text:
      format.formatToParts(at(hour)).find((part) => part.type === "dayPeriod")?.value ??
      (hour ? "PM" : "AM"),
  }))

  // Two wheels can turn at once, so each one starts from the latest time.
  const latest = React.useRef(time)
  React.useLayoutEffect(() => {
    latest.current = time
  })
  function change(part: Partial<typeof time>) {
    latest.current = { ...latest.current, ...part }
    const next = `${pad(latest.current.hour)}:${pad(latest.current.minute)}`
    setOwnValue(next)
    if (next !== value) onValueChange?.(next)
  }

  const wheels = (
    <div
      dir="ltr"
      data-slot="time-wheels"
      className={cn(
        "relative flex items-center justify-center gap-1 [--row:3rem] [--wheel:15rem]",
        isPhone && "[--row:3.5rem] [--wheel:17.5rem]"
      )}
    >
      <span
        aria-hidden
        className="squish-edge absolute inset-x-0 top-1/2 h-(--row) -translate-y-1/2 rounded-[calc(var(--radius)*0.8)] bg-primary [--edge:var(--primary-edge)]"
      />
      <TimeWheel
        label={hourLabel}
        options={hours}
        value={hour12 ? time.hour % 12 : time.hour}
        onValueChange={(hour) =>
          change({ hour: hour12 ? hour + (latest.current.hour >= 12 ? 12 : 0) : hour })
        }
      />
      <span aria-hidden className="relative -mt-1 text-3xl font-black text-primary-foreground">
        :
      </span>
      <TimeWheel
        label={minuteLabel}
        options={minutes}
        value={time.minute}
        onValueChange={(minute) => change({ minute })}
      />
      {hour12 && (
        <TimeWheel
          label={periodLabel}
          options={periods}
          value={afternoon ? 12 : 0}
          onValueChange={(half) => change({ hour: (latest.current.hour % 12) + half })}
        />
      )}
    </div>
  )

  const trigger = {
    ...triggerProps,
    disabled,
    "data-slot": "time-picker-trigger",
    "data-press": "",
    "data-placeholder": text ? undefined : "",
    // A label replaces what is inside a button, so the time is read out as well.
    "aria-describedby": cn(textId, describedBy),
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      startPress(event)
      onPointerDown?.(event)
    },
    className: cn(
      "squish flex h-12 w-full cursor-pointer items-center gap-3 rounded-(--radius) border-2 border-input bg-card px-4 text-start text-base font-bold text-card-foreground outline-none select-none [--edge:var(--input)] [--squish-x:1.01] hover:bg-accent",
      "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
      // Stays pushed in for as long as the wheels are open.
      "data-popup-open:squish-latched data-popup-open:border-primary data-popup-open:[--edge:var(--primary-edge)]",
      "data-placeholder:text-muted-foreground",
      "aria-invalid:border-destructive aria-invalid:[--edge:var(--destructive)]",
      "disabled:pointer-events-none disabled:opacity-50",
      className
    ),
    children: (
      <>
        <ClockIcon className="pointer-events-none size-5 shrink-0 stroke-[2.75] text-muted-foreground" />
        <span id={textId} className="min-w-0 flex-1 truncate tabular-nums" suppressHydrationWarning>
          {text ?? placeholder}
        </span>
      </>
    ),
  }
  // Done also takes the time you did not have to change.
  const done = { onClick: () => change({}), children: doneLabel }

  return (
    <>
      {isPhone ? (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger {...trigger} />
          <DrawerContent>
            <DrawerTitle className="text-center">{title}</DrawerTitle>
            {wheels}
            <DrawerFooter>
              <DrawerClose render={<Button size="lg" />} {...done} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ) : (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger {...trigger} />
          <PopoverContent className="w-auto min-w-64" align="start" aria-label={title}>
            {wheels}
            <PopoverClose render={<Button className="mb-(--depth)" />} {...done} />
          </PopoverContent>
        </Popover>
      )}
      {name && value && <input type="hidden" name={name} value={value} disabled={disabled} />}
    </>
  )
}

export { TimePicker }

import * as React from "react"
import { CheckIcon, SnowflakeIcon, XIcon } from "lucide-react"
import { cn } from "cn"

/** Days in a row. Put it in a Card, a dialog, or on its own. */
function Streak({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="streak"
      className={cn("flex w-full flex-col items-center gap-2 text-center", className)}
      {...props}
    />
  )
}

/** Burns while `lit`. It is only a picture, so say the same in text. */
function StreakFlame({ className, lit = true, ...props }: React.ComponentProps<"svg"> & { lit?: boolean }) {
  return (
    <svg
      data-slot="streak-flame"
      data-lit={lit ? "" : undefined}
      viewBox="0 0 64 72"
      aria-hidden
      className={cn(
        "group/streak-flame h-24 w-auto shrink-0 origin-bottom overflow-visible transition-[scale] duration-500 ease-(--ease-squish) not-data-lit:scale-90 motion-reduce:transition-none [&_path]:transition-[fill,stroke] [&_path]:duration-300",
        className
      )}
      {...props}
    >
      <g className="origin-bottom [transform-box:fill-box] group-data-lit/streak-flame:animate-[squish-flicker_1.6s_ease-in-out_infinite] motion-reduce:animate-none!">
        <path
          d="M33 5c1 12 19 19 20 37 1 15-8 25-21 25S10 57 11 42c1-9 7-13 8-22 4 2 7 6 8 10 5-7 7-15 6-25z"
          className="fill-primary stroke-primary stroke-[6] drop-shadow-[0_4px_0_var(--primary-edge)] [stroke-linejoin:round] group-not-data-lit/streak-flame:fill-off group-not-data-lit/streak-flame:stroke-off group-not-data-lit/streak-flame:drop-shadow-none"
        />
        <path
          d="M33 37c0 7 9 10 9 19 0 7-4 11-10 11s-10-4-10-11c0-5 3-7 4-11 2 1 3 2 4 4 2-4 3-7 3-12z"
          className="fill-white stroke-white stroke-3 opacity-85 [stroke-linejoin:round] group-not-data-lit/streak-flame:opacity-40"
        />
      </g>
    </svg>
  )
}

/** The number of days. A new number pops in. */
function StreakCount({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="streak-count"
      className={cn("text-6xl leading-none font-black tabular-nums", className)}
      {...props}
    >
      <span
        key={String(children)}
        className="inline-block transition-[scale] duration-500 ease-(--ease-squish) motion-reduce:transition-none starting:scale-50"
      >
        {children}
      </span>
    </div>
  )
}

function StreakLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="streak-label"
      className={cn("text-lg font-bold text-muted-foreground", className)}
      {...props}
    />
  )
}

/** Give it an `aria-label`, such as "This week". */
function StreakWeek({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="streak-week"
      className={cn("mt-3 flex w-full max-w-sm justify-between gap-1", className)}
      {...props}
    />
  )
}

const ICONS = { done: CheckIcon, frozen: SnowflakeIcon, missed: XIcon }

/** One day. `label` is what screen readers say, such as "Monday, done". */
function StreakDay({
  className,
  state = "upcoming",
  today = false,
  label,
  children,
  ...props
}: React.ComponentProps<"li"> & {
  state?: "done" | "frozen" | "missed" | "upcoming"
  today?: boolean
  label: string
}) {
  const Icon = state === "upcoming" ? null : ICONS[state]
  return (
    <li
      data-slot="streak-day"
      data-state={state}
      data-today={today ? "" : undefined}
      aria-current={today ? "date" : undefined}
      className={cn("group/streak-day flex flex-col items-center gap-1.5", className)}
      {...props}
    >
      <span className="sr-only">{label}</span>
      <span
        aria-hidden
        className="text-sm font-bold text-muted-foreground group-data-today/streak-day:text-primary-text"
      >
        {children}
      </span>
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-full bg-secondary group-data-today/streak-day:outline-3 group-data-today/streak-day:outline-offset-2 group-data-today/streak-day:outline-primary"
      >
        {Icon && (
          <span
            key={state}
            className={cn(
              "grid size-full place-items-center rounded-full transition-[scale] duration-500 ease-(--ease-squish) motion-reduce:transition-none starting:scale-0",
              state === "done" && "bg-primary text-primary-foreground",
              state === "frozen" && "bg-pop text-pop-foreground",
              state === "missed" && "text-muted-foreground"
            )}
          >
            <Icon className={cn("size-5 stroke-[3.5]", state === "frozen" && "size-5.5 stroke-[2.5]")} />
          </span>
        )}
      </span>
    </li>
  )
}

export { Streak, StreakCount, StreakDay, StreakFlame, StreakLabel, StreakWeek }

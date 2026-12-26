"use client"

import * as React from "react"
import { ChevronDownIcon, ChevronUpIcon, CrownIcon } from "lucide-react"
import { cn } from "cn"

import { useReorder } from "@/registry/squish/ui/use-reorder"

/** Who is first, second and third. Rows glide when their order changes. */
function Leaderboard({ className, ...props }: React.ComponentProps<"ol">) {
  const ref = React.useRef<HTMLOListElement>(null)
  useReorder(ref)

  return (
    <ol
      ref={ref}
      data-slot="leaderboard"
      className={cn("relative flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  )
}

const MEDALS = [
  "bg-[#ffc526] text-[#7a4b00] [--edge:#d99400]",
  "bg-[#c3d3e2] text-[#3f566d] [--edge:#94abc1]",
  "bg-[#f0a268] text-[#6f3408] [--edge:#c87437]",
]

/** One person. The first three get a medal. Give `you` to your own row. */
function LeaderboardItem({
  className,
  rank,
  you = false,
  change = 0,
  upLabel = "up",
  downLabel = "down",
  children,
  ...props
}: React.ComponentProps<"li"> & {
  rank: number
  you?: boolean
  /** How many places it went up, or down when it is below zero. */
  change?: number
  upLabel?: string
  downLabel?: string
}) {
  const medal = MEDALS[rank - 1]
  return (
    <li
      data-slot="leaderboard-item"
      data-you={you ? "" : undefined}
      aria-current={you ? "true" : undefined}
      className={cn(
        "flex min-h-16 items-center gap-3 rounded-(--radius) border-2 border-transparent px-3 py-2 font-bold data-you:z-10 data-you:border-primary data-you:bg-card data-you:text-card-foreground sm:gap-4 sm:px-4",
        className
      )}
      {...props}
    >
      <span className="flex w-9 shrink-0 flex-col items-center gap-1.5">
        <span
          data-slot="leaderboard-rank"
          className={cn(
            "grid min-w-8 place-items-center text-lg leading-none font-black tabular-nums",
            medal ? cn("size-8 rounded-full shadow-[0_3px_0_var(--edge)]", medal) : "text-muted-foreground"
          )}
        >
          {rank}
        </span>
        {change !== 0 && (
          <span
            data-slot="leaderboard-change"
            className={cn(
              "flex items-center text-xs leading-none font-black tabular-nums",
              change > 0 ? "text-success" : "text-destructive-text"
            )}
          >
            {change > 0 ? (
              <ChevronUpIcon role="img" aria-label={upLabel} className="size-3.5 stroke-[5]" />
            ) : (
              <ChevronDownIcon role="img" aria-label={downLabel} className="size-3.5 stroke-[5]" />
            )}
            {Math.abs(change)}
          </span>
        )}
      </span>
      {children}
    </li>
  )
}

function LeaderboardName({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="leaderboard-name"
      className={cn("min-w-0 flex-1 truncate text-base font-extrabold", className)}
      {...props}
    />
  )
}

function LeaderboardScore({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="leaderboard-score"
      className={cn("shrink-0 font-extrabold text-muted-foreground tabular-nums in-data-you:text-primary-text", className)}
      {...props}
    />
  )
}

/** A line between the rows, such as where the top ends and what that means. */
function LeaderboardZone({
  className,
  children,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="leaderboard-zone"
      className={cn(
        "flex items-center gap-3 py-1.5 text-sm font-extrabold text-primary-text before:h-1 before:flex-1 before:rounded-full before:bg-secondary after:h-1 after:flex-1 after:rounded-full after:bg-secondary [&_svg]:me-1.5 [&_svg]:inline [&_svg]:size-4.5 [&_svg]:stroke-[3.5]",
        className
      )}
      {...props}
    >
      <span className="max-w-3/4 text-center text-balance">{children}</span>
    </li>
  )
}

/** Stands for the first three. Write them from first to third. */
function LeaderboardPodium({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="leaderboard-podium"
      className={cn("mx-auto flex w-full max-w-sm items-end justify-center gap-2", className)}
      {...props}
    />
  )
}

const STANDS = [
  "order-2 [--stand:8rem]",
  "order-1 [--stand:5.75rem]",
  "order-3 [--stand:4.25rem]",
]

function LeaderboardPlace({
  className,
  place,
  children,
  ...props
}: React.ComponentProps<"li"> & { place: 1 | 2 | 3 }) {
  return (
    <li
      data-slot="leaderboard-place"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center **:data-[slot=leaderboard-name]:w-full **:data-[slot=leaderboard-name]:flex-none **:data-[slot=leaderboard-score]:text-sm",
        STANDS[place - 1],
        className
      )}
      {...props}
    >
      {place === 1 && (
        <CrownIcon aria-hidden className="-mb-1 size-8 rotate-0 fill-[#ffc526] stroke-[#d99400] stroke-[2.5]" />
      )}
      {children}
      <span
        className={cn(
          "squish-edge mt-1.5 mb-(--depth) grid h-(--stand) w-full place-items-start justify-center rounded-[calc(var(--radius)*0.8)] pt-3 text-4xl leading-none font-black",
          MEDALS[place - 1]
        )}
      >
        {place}
      </span>
    </li>
  )
}

export {
  Leaderboard,
  LeaderboardItem,
  LeaderboardName,
  LeaderboardPlace,
  LeaderboardPodium,
  LeaderboardScore,
  LeaderboardZone,
}

"use client"

import * as React from "react"
import { FlameIcon, StarIcon, TargetIcon, TimerIcon, type LucideIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/registry/squish/ui/button"
import { Card } from "@/registry/squish/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/registry/squish/ui/item"
import { Pressable } from "@/registry/squish/ui/pressable"

import { Confetti } from "./confetti"
import { HERO, INTRO, solution, TITLE, type Question } from "./data"

export function Start({ onStart, footer }: { onStart: () => void; footer?: React.ReactNode }) {
  return (
    <main className="flex min-h-svh flex-col bg-pop px-4 text-pop-foreground">
      <div className="m-auto grid max-w-xl justify-items-center gap-8 py-12 text-center">
        {/* Only toys, so screen readers skip them. */}
        <div aria-hidden className="flex gap-[min(1rem,3vw)] [--depth:10px]">
          {HERO.map((emoji) => (
            <Pressable
              key={emoji}
              tabIndex={-1}
              className="squish grid size-[min(6rem,25vw)] cursor-pointer place-items-center rounded-[calc(var(--radius)*1.5)] bg-white text-5xl select-none [--edge:var(--pop-edge)] sm:size-32 sm:text-7xl"
            >
              {emoji}
            </Pressable>
          ))}
        </div>
        <h1 className="mt-4 text-5xl font-black sm:text-7xl">{TITLE}</h1>
        <p className="text-xl font-bold text-balance">{INTRO}</p>
        <Button size="lg" className="mt-2 w-full max-w-xs text-xl" onClick={onStart}>
          Start
        </Button>
      </div>
      {footer && <div className="mx-auto w-full max-w-sm pb-4 text-foreground">{footer}</div>}
    </main>
  )
}

export type Score = {
  total: number
  missed: Question[]
  seconds: number
  bestStreak: number
}

export function Results({
  score: { total, missed, seconds, bestStreak },
  onAgain,
  footer,
}: {
  score: Score
  onAgain: () => void
  footer?: React.ReactNode
}) {
  const right = total - missed.length
  const stars = right === total ? 3 : right / total >= 0.6 ? 2 : 1
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => heading.current?.focus(), [])

  return (
    <main className="flex min-h-svh flex-col px-4">
      <Confetti count={stars * 25} />
      <div className="m-auto grid w-full max-w-xl justify-items-center gap-8 py-12">
        <div role="img" aria-label={`${stars} of 3 stars`} className="flex items-end gap-3">
          {[1, 2, 3].map((star) => (
            <StarIcon
              key={star}
              style={{ transitionDelay: `${star * 180}ms` }}
              className={cn(
                "size-20 stroke-[1.5] transition-[scale,rotate] duration-600 ease-(--ease-release) motion-reduce:transition-none starting:scale-0 starting:-rotate-45 sm:size-24",
                star === 2 && "mb-4",
                star <= stars
                  ? "fill-primary text-primary-edge drop-shadow-[0_var(--depth)_0_var(--primary-edge)]"
                  : "fill-muted text-border"
              )}
            />
          ))}
        </div>
        <div className="grid gap-2 text-center">
          <h1 ref={heading} tabIndex={-1} className="text-4xl font-black outline-hidden sm:text-5xl">
            {["Good try!", "Nice work!", "Perfect!"][stars - 1]}
          </h1>
          <p className="text-lg text-muted-foreground">
            {stars === 3 ? "Not a single slip." : "And you got every one of them in the end."}
          </p>
        </div>
        <dl className="grid w-full grid-cols-3 gap-3 sm:gap-4">
          <Stat icon={TargetIcon} title="First try" value={`${right}/${total}`} className="bg-success [--edge:var(--success-edge)]" />
          <Stat
            icon={TimerIcon}
            title="Time"
            value={`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`}
            className="bg-pop [--edge:var(--pop-edge)]"
          />
          <Stat icon={FlameIcon} title="In a row" value={bestStreak} className="bg-warning [--edge:var(--warning-edge)]" />
        </dl>
        {missed.length > 0 && (
          <Card className="w-full gap-2 px-3 py-4">
            <h2 className="px-3.5 pt-1 text-lg font-extrabold">Worth another look</h2>
            <ItemGroup>
              {missed.map((question) => (
                <Item key={question.text} size="sm">
                  <ItemContent>
                    <ItemTitle>{question.text}</ItemTitle>
                    <ItemDescription className="line-clamp-none">{solution(question)}</ItemDescription>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </Card>
        )}
        <Button size="lg" className="w-full max-w-xs" onClick={onAgain}>
          Play again
        </Button>
      </div>
      {footer && <div className="mx-auto w-full max-w-sm pb-4">{footer}</div>}
    </main>
  )
}

function Stat({
  icon: Icon,
  title,
  value,
  className,
}: {
  icon: LucideIcon
  title: string
  value: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "squish-edge flex flex-col items-center gap-1 rounded-(--radius) px-2 py-4 text-white",
        className
      )}
    >
      <dt className="flex items-center gap-1.5 text-sm font-bold">
        <Icon aria-hidden className="size-4 stroke-[2.75]" />
        {title}
      </dt>
      <dd className="text-2xl font-black tabular-nums sm:text-3xl">{value}</dd>
    </div>
  )
}

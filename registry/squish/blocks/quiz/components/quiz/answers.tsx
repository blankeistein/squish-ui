"use client"

import * as React from "react"
import { CheckIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { Kbd } from "@/registry/squish/ui/kbd"
import { RadioCard, RadioCardGroup, RadioCardTitle } from "@/registry/squish/ui/radio-card"
import { Slider } from "@/registry/squish/ui/slider"
import { Toggle } from "@/registry/squish/ui/toggle"

import type { Answer, Option, Question } from "./data"

type Of<Type extends Question["type"]> = {
  question: Extract<Question, { type: Type }>
  answer: Answer
  /** The answer has been checked, so it shows what was right. */
  checked: boolean
  onAnswer: (answer: Answer) => void
}

type Mark = "right" | "wrong" | undefined

const MARKS = {
  right:
    "border-success! bg-[color-mix(in_oklab,var(--success)_16%,var(--card))]! text-card-foreground! opacity-100! [--edge:var(--success)]!",
  wrong:
    "border-destructive! bg-[color-mix(in_oklab,var(--destructive)_14%,var(--card))]! text-card-foreground! opacity-100! [--edge:var(--destructive)]!",
}

/** The colour never tells it alone: a tick or a cross goes with it. */
function MarkIcon({ mark }: { mark: Mark }) {
  if (!mark) return null
  const Icon = mark === "right" ? CheckIcon : XIcon
  return (
    <span
      className={cn(
        "absolute -end-2 -top-2 z-10 grid size-7 place-items-center rounded-full text-white transition-[scale] duration-300 ease-(--ease-release) starting:scale-0 motion-reduce:transition-none [&_svg]:size-4.5 [&_svg]:stroke-[3.75]",
        mark === "right" ? "bg-success" : "bg-destructive"
      )}
    >
      <Icon />
      <span className="sr-only">{mark === "right" ? "Right" : "Wrong"}</span>
    </span>
  )
}

/** The number key that does the same. See the key handler in quiz.tsx. */
function Shortcut({ number }: { number: number }) {
  return (
    <Kbd aria-hidden className="absolute start-2.5 top-2.5 max-md:hidden pointer-coarse:hidden">
      {number}
    </Kbd>
  )
}

function Picture({ emoji, className }: { emoji?: string; className?: string }) {
  return emoji ? (
    <span aria-hidden className={cn("text-5xl leading-none", className)}>
      {emoji}
    </span>
  ) : null
}

const PICTURE_KEY = "relative h-auto flex-col gap-2 px-2 py-5 text-base whitespace-normal"

export function Choose({ question, answer, checked, onAnswer }: Of<"choose">) {
  const pictures = question.options.some(({ emoji }) => emoji)

  return (
    <RadioCardGroup
      aria-label={question.text}
      value={answer[0] ?? null}
      onValueChange={(name) => onAnswer([name as string])}
      disabled={checked}
      className={pictures ? "grid-cols-2 gap-x-4 gap-y-6" : "gap-4"}
    >
      {question.options.map(({ name, emoji }, i) => {
        const mark =
          !checked ? undefined
          : name === question.answer ? "right"
          : name === answer[0] ? "wrong"
          : undefined
        return (
          <RadioCard
            key={name}
            value={name}
            data-option={i + 1}
            className={cn(
              // The colour of the card says it already, so the round mark can go.
              "[&>[aria-hidden]:last-child]:hidden",
              pictures ? "justify-center py-6" : "md:ps-14",
              !checked && "data-checked:bg-secondary",
              mark && MARKS[mark]
            )}
          >
            <span className={cn("flex items-center gap-3", pictures && "flex-col")}>
              <Picture emoji={emoji} className="text-6xl" />
              <RadioCardTitle className="text-lg">{name}</RadioCardTitle>
            </span>
            <Shortcut number={i + 1} />
            <MarkIcon mark={mark} />
          </RadioCard>
        )
      })}
    </RadioCardGroup>
  )
}

export function Several({ question, answer, checked, onAnswer }: Of<"several">) {
  return (
    <div
      role="group"
      aria-label={question.text}
      className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3"
    >
      {question.options.map(({ name, emoji }, i) => {
        const chosen = answer.includes(name)
        const mark =
          !checked ? undefined
          : question.answer.includes(name) ? "right"
          : chosen ? "wrong"
          : undefined
        return (
          <Toggle
            key={name}
            variant="outline"
            data-option={i + 1}
            disabled={checked}
            pressed={chosen}
            onPressedChange={(on) =>
              onAnswer(on ? [...answer, name] : answer.filter((other) => other !== name))
            }
            className={cn(
              PICTURE_KEY,
              "data-pressed:bg-secondary data-pressed:text-secondary-foreground",
              mark && MARKS[mark],
              // Missed ones are green too, but dashed: they were not chosen.
              mark === "right" && !chosen && "border-dashed!"
            )}
          >
            <Shortcut number={i + 1} />
            <Picture emoji={emoji} />
            {name}
            <MarkIcon mark={mark} />
          </Toggle>
        )
      })}
    </div>
  )
}

export function NumberGuess({ question, answer, checked, onAnswer }: Of<"number">) {
  const number = Number(answer[0])

  return (
    <div className="grid gap-6">
      <div className="grid justify-items-center gap-3">
        <output aria-hidden className="text-7xl font-black tabular-nums">
          {number}
        </output>
        <div aria-hidden className="flex min-h-9 flex-wrap justify-center gap-1 text-2xl">
          {Array.from({ length: number }, (_, i) => (
            <span
              key={i}
              className="transition-[scale] duration-300 ease-(--ease-release) starting:scale-0 motion-reduce:transition-none"
            >
              {question.unit}
            </span>
          ))}
        </div>
      </div>
      <div>
        <Slider
          aria-label={question.text}
          min={question.min}
          max={question.max}
          value={number}
          disabled={checked}
          onValueChange={(next) => onAnswer([String(next)])}
        />
        <div aria-hidden className="flex justify-between px-3 font-bold text-muted-foreground">
          <span>{question.min}</span>
          <span>{question.max}</span>
        </div>
      </div>
    </div>
  )
}

export function Order({ question, answer, checked, onAnswer }: Of<"order">) {
  const optionOf = (name: string) => question.options.find((option) => option.name === name)!
  const tile = "relative h-auto min-w-0 flex-col gap-2 px-0.5 py-4 text-[0.8125rem] sm:text-base"

  return (
    <div className="grid gap-8">
      <div className="grid gap-2">
        <div aria-hidden className="flex justify-between font-bold text-muted-foreground">
          <span>{question.from}</span>
          <span>{question.to}</span>
        </div>
        <ol
          aria-label={`From ${question.from.toLowerCase()} to ${question.to.toLowerCase()}`}
          className="grid auto-cols-fr grid-flow-col gap-2 sm:gap-3"
        >
          {question.answer.map((right, i) => {
            const name = answer[i]
            const mark = !checked ? undefined : name === right ? "right" : "wrong"
            return (
              <li key={i} className="grid min-h-28 rounded-(--radius) bg-muted shadow-[inset_0_3px_0_var(--border)]">
                {name ? (
                  <Toggle
                    variant="outline"
                    pressed={false}
                    disabled={checked}
                    aria-label={`${name}, take it back`}
                    onPressedChange={() => onAnswer(answer.filter((other) => other !== name))}
                    className={cn(tile, mark && MARKS[mark])}
                  >
                    <Picture emoji={optionOf(name).emoji} className="text-4xl sm:text-5xl" />
                    {name}
                    <MarkIcon mark={mark} />
                  </Toggle>
                ) : (
                  <span className="place-self-center text-2xl font-black text-muted-foreground">
                    {i + 1}
                    <span className="sr-only">, empty</span>
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
      <div
        role="group"
        aria-label="Animals"
        className="grid auto-cols-fr grid-flow-col gap-2 sm:gap-3"
      >
        {question.options.map(({ name, emoji }, i) => (
          <Toggle
            key={name}
            variant="outline"
            data-option={i + 1}
            // Its text is hidden while it is in the row above.
            aria-label={name}
            pressed={answer.includes(name)}
            disabled={checked}
            onPressedChange={(on) =>
              onAnswer(on ? [...answer, name] : answer.filter((other) => other !== name))
            }
            // It moved up, so only its place is left. Pressing that brings it back.
            className={cn(
              tile,
              "min-h-28 data-pressed:border-dashed data-pressed:border-border data-pressed:bg-transparent data-pressed:shadow-none data-pressed:*:invisible"
            )}
          >
            <Shortcut number={i + 1} />
            <Picture emoji={emoji} className="text-4xl sm:mt-4 sm:text-5xl" />
            <span>{name}</span>
          </Toggle>
        ))}
      </div>
    </div>
  )
}

type Side = "left" | "right"

export function Match({ question, answer, onAnswer }: Of<"match">) {
  const [picked, setPicked] = React.useState<{ side: Side; name: string }>()
  const [miss, setMiss] = React.useState<string[]>([])
  const [said, setSaid] = React.useState("")
  const timer = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const lefts = question.pairs.map(({ left }) => left)
  const rights = question.pairs.map(({ right }): Option => ({ name: right }))
  // From A to Z, so the place says nothing about the answer.
  rights.sort((a, b) => a.name.localeCompare(b.name))
  const isDone = (side: Side, name: string) =>
    question.pairs.some((pair) =>
      answer.includes(pair.left.name) &&
      (side === "left" ? pair.left.name === name : pair.right === name)
    )

  function pick(side: Side, name: string) {
    if (isDone(side, name)) return
    setMiss([])
    if (!picked || picked.side === side) {
      setPicked(picked?.name === name ? undefined : { side, name })
      return
    }
    const [left, right] = side === "left" ? [name, picked.name] : [picked.name, name]
    setPicked(undefined)
    if (question.pairs.some((pair) => pair.left.name === left && pair.right === right)) {
      setSaid(`${left} and ${right} match`)
      onAnswer([...answer, left])
    } else {
      setSaid(`${left} and ${right} do not match`)
      setMiss([left, right])
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setMiss([]), 700)
    }
  }

  const column = (side: Side, options: Option[]) => (
    <div role="group" aria-label={side === "left" ? "Animals" : "Babies"} className="grid gap-4">
      {options.map(({ name, emoji }, i) => {
        const done = isDone(side, name)
        const mark = done ? "right" : miss.includes(name) ? "wrong" : undefined
        return (
          <Toggle
            key={name}
            variant="outline"
            size="lg"
            data-option={i + 1 + (side === "right" ? options.length : 0)}
            pressed={picked?.side === side && picked.name === name}
            aria-disabled={done || undefined}
            onPressedChange={() => pick(side, name)}
            className={cn(
              "relative h-16 px-3 data-pressed:bg-secondary data-pressed:text-secondary-foreground",
              mark && MARKS[mark],
              done && "pointer-events-none"
            )}
          >
            <Shortcut number={i + 1 + (side === "right" ? options.length : 0)} />
            <Picture emoji={emoji} className="text-3xl" />
            {name}
            <MarkIcon mark={mark} />
          </Toggle>
        )
      })}
    </div>
  )

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-8">
      {column("left", lefts)}
      {column("right", rights)}
      <p role="status" className="sr-only">{said}</p>
    </div>
  )
}

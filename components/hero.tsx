"use client"

import * as React from "react"
import Link from "next/link"

import { generatePalette, normalizeHex, type Label } from "@/lib/palette"
import { Button, buttonVariants } from "@/registry/squish/ui/button"
import { Input } from "@/registry/squish/ui/input"
import { Slider } from "@/registry/squish/ui/slider"
import { Switch } from "@/registry/squish/ui/switch"

import { CopyButton } from "./copy-button"
import { PRESETS, useColours, useDark } from "./theme"

function keyStyle(seed: string, label: Label) {
  const t = generatePalette(seed, label).light
  return {
    "--primary": t.primary,
    "--primary-foreground": t["primary-foreground"],
    "--primary-edge": t["primary-edge"],
  } as React.CSSProperties
}

export function Hero() {
  const { seed, label, change } = useColours()

  return (
    <div className="bg-pop text-pop-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pt-12 pb-28 text-center sm:px-8 sm:pt-16 sm:pb-32">
        <div
          role="group"
          aria-label="Colour presets"
          className="grid w-full max-w-4xl grid-cols-6 gap-1.5 rounded-[calc(var(--radius)*1.2+0.5rem)] bg-black/70 px-2 pt-2 pb-[calc(0.5rem+clamp(7px,1.6vw,18px))] sm:gap-3 sm:rounded-[calc(var(--radius)*1.2+1rem)] sm:px-4 sm:pt-4 sm:pb-[calc(1rem+clamp(7px,1.6vw,18px))]"
        >
          {PRESETS.map((key) => (
            <Button
              key={key.seed}
              aria-label={`Use ${key.name}`}
              aria-pressed={seed === key.seed}
              onClick={() => change({ seed: key.seed })}
              style={keyStyle(key.seed, label)}
              className="aspect-[4/5] h-auto w-full rounded-[calc(var(--radius)*1.2)] px-0 pb-[8%] text-[clamp(2.4rem,11vw,8rem)] leading-none font-black [--depth:clamp(7px,1.6vw,18px)] aria-pressed:squish-latched"
            >
              {key.letter}
            </Button>
          ))}
        </div>
        <h1 className="sr-only">Squish UI</h1>
        <p className="max-w-2xl text-2xl leading-snug font-extrabold text-balance sm:text-3xl">
          shadcn/ui components with real depth. Press a letter to recolour the
          whole library.
        </p>
        <Link href="/docs" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Get started
        </Link>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  children,
}: {
  label: string
  value?: string
  children: React.ReactNode
}) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="flex justify-between gap-2 text-sm font-bold">
        {label}
        {value && <span className="text-muted-foreground tabular-nums">{value}</span>}
      </span>
      {children}
    </label>
  )
}

export function ThemePanel() {
  const { seed, label, shape, css, change } = useColours()
  const [dark, setDark] = useDark()
  /** What is being typed. Null shows the current seed. */
  const [draft, setDraft] = React.useState<string | null>(null)

  return (
    <div className="squish-edge grid items-end gap-x-8 gap-y-5 rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card p-5 [--edge:var(--card-edge)] sm:grid-cols-2 sm:p-6 lg:grid-cols-[1.2fr_1fr_1fr_auto_auto]">
      <div className="flex items-end gap-3">
        <label className="squish relative block size-12 shrink-0 cursor-pointer rounded-(--radius) bg-primary [--edge:var(--primary-edge)] focus-within:outline-3 focus-within:outline-offset-8 focus-within:outline-ring">
          <span className="sr-only">Pick a seed colour</span>
          <input
            type="color"
            value={seed}
            onChange={(e) => change({ seed: e.target.value })}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
        </label>
        <Field label="Seed colour">
          <Input
            id="seed-hex"
            value={draft ?? seed}
            spellCheck={false}
            aria-invalid={draft !== null && normalizeHex(draft) === null}
            onChange={(e) => {
              setDraft(e.target.value)
              const hex = normalizeHex(e.target.value)
              if (hex) change({ seed: hex })
            }}
            onBlur={() => setDraft(null)}
            className="font-bold uppercase"
          />
        </Field>
      </div>
      <Field label="Depth" value={`${shape.depth}px`}>
        <Slider
          aria-label="Depth"
          min={0}
          max={10}
          value={shape.depth}
          onValueChange={(depth) => change({ shape: { ...shape, depth } })}
        />
      </Field>
      <Field label="Roundness" value={`${shape.radius}px`}>
        <Slider
          aria-label="Roundness"
          min={0}
          max={28}
          value={shape.radius}
          onValueChange={(radius) => change({ shape: { ...shape, radius } })}
        />
      </Field>
      <div className="flex flex-col gap-2 text-sm font-bold">
        <label className="flex cursor-pointer items-center gap-3">
          <Switch size="sm" checked={dark} onCheckedChange={setDark} />
          Dark
        </label>
        <label className="flex cursor-pointer items-center gap-3">
          <Switch
            size="sm"
            checked={label === "white"}
            onCheckedChange={(on) => change({ label: on ? "white" : "auto" })}
          />
          White labels
        </label>
      </div>
      <CopyButton text={css}>Copy theme</CopyButton>
    </div>
  )
}

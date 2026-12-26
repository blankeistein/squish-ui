"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"

import { generatePalette, normalizeHex, type Label } from "@/lib/palette"
import { Button, buttonVariants } from "@/registry/squish/ui/button"
import { ColorPicker } from "@/registry/squish/ui/color-picker"
import { Input } from "@/registry/squish/ui/input"
import { Slider } from "@/registry/squish/ui/slider"
import { Switch } from "@/registry/squish/ui/switch"
import { useIsPhone } from "@/registry/squish/ui/use-phone"

import { CopyButton } from "./copy-button"
import { PRESETS, useColours, useDark } from "./theme"

/** The palettes of the letters never change. */
const keyStyles = new Map<string, React.CSSProperties>()

function keyStyle(seed: string, label: Label) {
  const known = keyStyles.get(seed + label)
  if (known) return known
  const t = generatePalette(seed, label).light
  const style = {
    "--primary": t.primary,
    "--primary-foreground": t["primary-foreground"],
    "--primary-edge": t["primary-edge"],
  } as React.CSSProperties
  keyStyles.set(seed + label, style)
  return style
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

const COLOURS = PRESETS.map(({ name, seed }) => ({ label: name, value: seed }))

/** A colour to pick or to type. */
function ColourField({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string
  label: string
  value: string
  onChange: (hex: string) => void
  /** Below the text of the label, at the end. */
  children?: React.ReactNode
}) {
  /** What is being typed. Null shows the current colour. */
  const [draft, setDraft] = React.useState<string | null>(null)

  // On a phone the sheet covers the page, and recolouring all of it is slow. It
  // follows as soon as the finger rests.
  const isPhone = useIsPhone()
  const [picked, setPicked] = React.useState<string | null>(null)
  const timer = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function pick(next: string) {
    window.clearTimeout(timer.current)
    if (!isPhone) return onChange(next)
    setPicked(next)
    timer.current = window.setTimeout(() => {
      onChange(next)
      setPicked(null)
    }, 180)
  }

  return (
    <div className="flex items-end gap-3">
      <ColorPicker
        variant="swatch"
        aria-label={`Pick a ${label.toLowerCase()}`}
        title={label}
        value={picked ?? value}
        onValueChange={pick}
        presets={COLOURS}
        className="mb-(--depth)"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex justify-between gap-2 text-sm font-bold">
          <label htmlFor={id}>{label}</label>
          {children}
        </div>
        <Input
          id={id}
          value={draft ?? value}
          spellCheck={false}
          aria-invalid={draft !== null && normalizeHex(draft) === null}
          onChange={(e) => {
            setDraft(e.target.value)
            const hex = normalizeHex(e.target.value)
            if (hex) onChange(hex)
          }}
          onBlur={() => setDraft(null)}
          className="font-bold uppercase"
        />
      </div>
    </div>
  )
}

/** `narrow` keeps two columns, next to a menu. */
export function ThemePanel({ narrow = false }: { narrow?: boolean }) {
  const { seed, secondary, label, shape, css, change } = useColours()
  const [dark, setDark] = useDark()

  return (
    <div
      className={cn(
        "squish-edge grid items-end gap-x-8 gap-y-6 rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card p-5 [--edge:var(--card-edge)] sm:grid-cols-2 sm:p-6",
        !narrow && "lg:grid-cols-[1fr_1fr_auto]"
      )}
    >
      <ColourField
        id="seed-hex"
        label="Main colour"
        value={seed}
        onChange={(next) => change({ seed: next })}
      />
      <ColourField
        id="secondary-hex"
        label="Secondary colour"
        value={secondary ?? generatePalette(seed, label).light.pop}
        onChange={(next) => change({ secondary: next })}
      >
        {secondary ? (
          <button
            type="button"
            onClick={() => change({ secondary: null })}
            className="cursor-pointer rounded-sm text-primary-text underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Reset
            <span className="sr-only"> the secondary colour</span>
          </button>
        ) : (
          <span className="text-muted-foreground">Automatic</span>
        )}
      </ColourField>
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
      <div
        className={cn(
          "flex flex-col gap-2 text-sm font-bold",
          !narrow && "lg:col-start-3 lg:row-start-1"
        )}
      >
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

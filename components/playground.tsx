"use client"

import * as React from "react"

import {
  DEFAULT_SHAPE,
  generatePalette,
  normalizeHex,
  toCss,
  type Label,
} from "@/lib/palette"
import { DEFAULT_SEED, REPO } from "@/lib/site"
import { Button } from "@/registry/squish/ui/button"
import { Input } from "@/registry/squish/ui/input"
import { Slider } from "@/registry/squish/ui/slider"
import { Switch } from "@/registry/squish/ui/switch"
import { Toaster } from "@/registry/squish/ui/toast"
import { TooltipProvider } from "@/registry/squish/ui/tooltip"

import { CopyButton } from "./copy-button"
import { Examples } from "./examples"
import { Reference } from "./reference"

/** The six letters double as colour presets. */
const PRESETS = [
  { letter: "S", name: "Mango", seed: DEFAULT_SEED },
  { letter: "q", name: "Raspberry", seed: "#e0245e" },
  { letter: "u", name: "Blueberry", seed: "#2f6bff" },
  { letter: "i", name: "Mint", seed: "#1fbf8f" },
  { letter: "s", name: "Grape", seed: "#8b4dff" },
  { letter: "h", name: "Tangerine", seed: "#ff6b2c" },
]

function keyStyle(seed: string, label: Label) {
  const t = generatePalette(seed, label).light
  return {
    "--primary": t.primary,
    "--primary-foreground": t["primary-foreground"],
    "--primary-edge": t["primary-edge"],
  } as React.CSSProperties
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

export function Playground() {
  const [seed, setSeed] = React.useState(DEFAULT_SEED)
  const [hexDraft, setHexDraft] = React.useState(DEFAULT_SEED)
  const [shape, setShape] = React.useState(DEFAULT_SHAPE)
  const [dark, setDark] = React.useState(false)
  const [label, setLabel] = React.useState<Label>("white")

  const css = React.useMemo(
    () => toCss(generatePalette(seed, label), shape),
    [seed, label, shape]
  )

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  function pick(next: string) {
    setSeed(next)
    setHexDraft(next)
  }

  const invalid = normalizeHex(hexDraft) === null

  return (
    <Toaster>
      <style>{css}</style>

      <header className="bg-pop text-pop-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pt-14 pb-24 text-center sm:px-8 sm:pt-20 sm:pb-28">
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
                onClick={() => pick(key.seed)}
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
        </div>
      </header>

      <section aria-label="Theme" className="mx-auto -mt-14 max-w-6xl px-4 sm:px-8">
        <div className="squish-edge grid items-end gap-x-8 gap-y-5 rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card p-5 [--edge:var(--card-edge)] sm:grid-cols-2 sm:p-6 lg:grid-cols-[1.2fr_1fr_1fr_auto_auto]">
          <div className="flex items-end gap-3">
            <label className="squish relative block size-12 shrink-0 cursor-pointer rounded-(--radius) bg-primary [--edge:var(--primary-edge)] focus-within:outline-3 focus-within:outline-offset-8 focus-within:outline-ring">
              <span className="sr-only">Pick a seed colour</span>
              <input
                id="seed-picker"
                type="color"
                value={seed}
                onChange={(e) => pick(e.target.value)}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
            </label>
            <Field label="Seed colour">
              <Input
                id="seed-hex"
                value={hexDraft}
                spellCheck={false}
                aria-invalid={invalid}
                onChange={(e) => {
                  setHexDraft(e.target.value)
                  const hex = normalizeHex(e.target.value)
                  if (hex) setSeed(hex)
                }}
                onBlur={() => setHexDraft(seed)}
                className="font-bold uppercase"
              />
            </Field>
          </div>
          <Field label="Depth" value={`${shape.depth}px`}>
            <Slider
              id="depth"
              aria-label="Depth"
              min={0}
              max={10}
              value={shape.depth}
              onValueChange={(depth) => setShape({ ...shape, depth })}
            />
          </Field>
          <Field label="Roundness" value={`${shape.radius}px`}>
            <Slider
              id="radius"
              aria-label="Roundness"
              min={0}
              max={28}
              value={shape.radius}
              onValueChange={(radius) => setShape({ ...shape, radius })}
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
                onCheckedChange={(on) => setLabel(on ? "white" : "auto")}
              />
              White labels
            </label>
          </div>
          <CopyButton text={css}>Copy theme</CopyButton>
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-20 sm:px-8">
        <section className="flex flex-col gap-8">
          <h2 className="text-3xl font-black sm:text-4xl">In a real app</h2>
          <Examples />
        </section>

        <section className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="flex max-w-xl flex-col gap-2">
              <h2 className="text-3xl font-black sm:text-4xl">Components</h2>
              <p className="text-muted-foreground">
                Add the theme once, then any component you need. The theme
                replaces your current colour tokens.
              </p>
            </div>
            <CopyButton
              variant="pop"
              text={`npx shadcn@latest add ${REPO}/theme`}
            >
              Copy theme install command
            </CopyButton>
          </div>
          <TooltipProvider>
            <Reference />
          </TooltipProvider>
        </section>
      </main>

      <footer className="bg-pop-edge text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-8 font-bold sm:px-8">
          <span>Squish UI</span>
          <span>MIT licensed, built on shadcn/ui and Base UI</span>
        </div>
      </footer>
    </Toaster>
  )
}

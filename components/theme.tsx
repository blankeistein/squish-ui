"use client"

import * as React from "react"

import { DEFAULT_SHAPE, generatePalette, toCss, type Label } from "@/lib/palette"
import { DEFAULT_SEED } from "@/lib/site"
import { createStore } from "@/lib/store"

/** The six letters on the home page double as colour presets. */
export const PRESETS = [
  { letter: "S", name: "Mango", seed: DEFAULT_SEED },
  { letter: "q", name: "Raspberry", seed: "#e0245e" },
  { letter: "u", name: "Blueberry", seed: "#2f6bff" },
  { letter: "i", name: "Mint", seed: "#1fbf8f" },
  { letter: "s", name: "Grape", seed: "#8b4dff" },
  { letter: "h", name: "Tangerine", seed: "#ff6b2c" },
]

const COLOURS = {
  seed: DEFAULT_SEED,
  /** Null for one that contrasts with the seed. */
  secondary: null as string | null,
  label: "white" as Label,
  shape: DEFAULT_SHAPE,
}
type Colours = typeof COLOURS

let latest = { key: "", css: "" }

/** Remembers the latest, as several parts of a page ask for the same one. */
function themeCss({ seed, secondary, label, shape }: Colours) {
  const key = JSON.stringify([seed, secondary, label, shape])
  if (key !== latest.key)
    latest = { key, css: toCss(generatePalette(seed, label, secondary), shape) }
  return latest.css
}

/** Doubled selectors win from the stylesheet, whichever of the two loads last. */
const siteCss = (colours: Colours) =>
  themeCss(colours).replace(":root", ":root:root").replace(".dark", ".dark.dark")

const CSS_KEY = "squish-css"
const DARK_KEY = "squish-dark"
const STYLE_ID = "squish-theme"

function applyCss(css: string) {
  let style = document.getElementById(STYLE_ID)
  if (!style) {
    style = document.createElement("style")
    style.id = STYLE_ID
    document.head.append(style)
  }
  style.textContent = css
}

const colourStore = createStore("squish-colours", COLOURS, (colours) => {
  const css = siteCss(colours)
  applyCss(css)
  try {
    localStorage.setItem(CSS_KEY, css)
  } catch {
    // Only used to avoid a flash on the next visit.
  }
})

const darkStore = createStore(DARK_KEY, false, (dark) => {
  document.documentElement.classList.toggle("dark", dark)
})

export function useColours() {
  const [colours, set] = colourStore.useStore()
  const css = React.useMemo(() => themeCss(colours), [colours])
  return {
    ...colours,
    css,
    change: (next: Partial<Colours>) => set({ ...colours, ...next }),
  }
}

export const useDark = darkStore.useStore

/** Follows the colours chosen elsewhere, on a page without the menus for it. */
export function ThemeSync() {
  useColours()
  useDark()
  return null
}

/** Runs before the first paint, so a saved theme never flashes. */
export function ThemeScript() {
  const run = `try{var c=localStorage.getItem("${CSS_KEY}");if(c){var s=document.createElement("style");s.id="${STYLE_ID}";s.textContent=c;document.head.append(s)}if(localStorage.getItem("${DARK_KEY}")==="true")document.documentElement.classList.add("dark")}catch(e){}`
  return <script dangerouslySetInnerHTML={{ __html: run }} />
}

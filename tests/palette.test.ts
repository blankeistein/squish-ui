import assert from "node:assert/strict"
import { test } from "node:test"

import { contrast, difference, generatePalette, normalizeHex } from "../lib/palette"

// Every 0x33 step per channel, plus extremes and mid greys: 216+ seeds.
const steps = ["00", "33", "66", "99", "cc", "ff"]
const seeds = steps
  .flatMap((r) => steps.flatMap((g) => steps.map((b) => `#${r}${g}${b}`)))
  .concat(["#ffb01f", "#777777", "#808080", "#58cc02"])

const LABELS: [string, string][] = [
  ["primary-foreground", "primary"],
  ["pop-foreground", "pop"],
  ["destructive-foreground", "destructive"],
  ["success-foreground", "success"],
  ["warning-foreground", "warning"],
]

const TEXT: [string, string][] = [
  ["secondary-foreground", "secondary"],
  ["foreground", "background"],
  ["foreground", "card"],
  ["foreground", "muted"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "muted"],
  ["muted-foreground", "secondary"],
  ["primary-text", "background"],
  ["primary-text", "card"],
  ["primary-text", "muted"],
  ["destructive-text", "background"],
  ["destructive-text", "card"],
  ["destructive-text", "muted"],
]

const UI: [string, string][] = [
  ["ring", "background"],
  ["ring", "card"],
  ["input", "background"],
  ["input", "card"],
  ["off", "background"],
  ["off", "card"],
]

// Dark mode only: a light seed may be faint on a light page, where the edge
// and label carry the shape instead.
test("primary fills stand out from dark surfaces", () => {
  for (const seed of seeds) {
    const { dark } = generatePalette(seed)
    for (const s of ["background", "card"])
      assert.ok(contrast(dark.primary, dark[s]) >= 2.95, `${seed} on ${s}: ${contrast(dark.primary, dark[s]).toFixed(2)}`)
  }
})

function check(
  pairs: [string, string][],
  ratio: number,
  labels: ("white" | "auto")[] = ["white", "auto"]
) {
  for (const label of labels)
  for (const seed of seeds) {
    const palette = generatePalette(seed, label)
    for (const mode of ["light", "dark"] as const) {
      for (const [a, b] of pairs) {
        const got = contrast(palette[mode][a], palette[mode][b])
        assert.ok(
          got >= ratio,
          `${seed} ${mode}: ${a} on ${b} is ${got.toFixed(2)}, needs ${ratio}`
        )
      }
    }
  }
}

test("auto labels reach 4.5:1 for any seed", () => check(LABELS, 4.5, ["auto"]))
test("white labels are always white", () => {
  for (const seed of seeds)
    for (const [fg] of LABELS)
      assert.equal(generatePalette(seed).light[fg], "#ffffff")
})
test("text tokens reach 4.5:1 for any seed", () => check(TEXT, 4.5))
test("rings and control outlines reach 3:1 for any seed", () => check(UI, 3))

test("white labels keep the chosen colour exactly", () => {
  for (const seed of ["#ffb01f", "#ffee00", "#2f6bff", "#e0245e", "#1fbf8f", "#ffffff"])
    assert.equal(generatePalette(seed).light.primary, seed)
})

test("neighbouring chart colours are easy to tell apart for any seed", () => {
  for (const seed of seeds) {
    const palette = generatePalette(seed)
    for (const mode of ["light", "dark"] as const) {
      const colours = [1, 2, 3, 4, 5].map((n) => palette[mode][`chart-${n}`])
      colours.slice(1).forEach((colour, i) => {
        const { full, blind } = difference(colours[i], colour)
        const pair = `${seed} ${mode}: chart-${i + 1} and chart-${i + 2}`
        assert.ok(full >= 15, `${pair} are ${full.toFixed(1)} apart, need 15`)
        assert.ok(blind >= 8, `${pair} are ${blind.toFixed(1)} apart when colour blind, need 8`)
      })
    }
  }
})

test("edges are always darker than their fill", () => {
  for (const seed of seeds) {
    const { light, dark } = generatePalette(seed)
    for (const t of [light, dark])
      for (const n of ["primary", "pop", "destructive", "success", "warning", "secondary"])
        assert.ok(contrast(t[`${n}-edge`], "#ffffff") > contrast(t[n], "#ffffff"), `${seed} ${n}`)
  }
})

test("normalizeHex accepts short and bare hex, rejects junk", () => {
  assert.equal(normalizeHex("F80"), "#ff8800")
  assert.equal(normalizeHex(" #ABCDEF "), "#abcdef")
  assert.equal(normalizeHex("#12"), null)
  assert.equal(normalizeHex("tomato"), null)
})

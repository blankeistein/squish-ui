/**
 * Squish UI palette engine: one seed colour in, and a second one if you like, a
 * full light and dark token set out. No dependencies, so it runs in the browser, in Node and in build scripts.
 *
 * Guarantees, covered by tests/palette.test.ts:
 * - body, muted and link text has at least 4.5:1 contrast
 * - button labels have at least 4.5:1 with `label: "auto"`. The default,
 *   `label: "white"`, always uses white and never darkens the chosen colour,
 *   so contrast is up to whoever picks the seed
 * - focus rings and control outlines have at least 3:1 against the page
 * - neighbouring chart colours are easy to tell apart, also when colour blind
 */

type Oklch = { l: number; c: number; h: number }

export type Tokens = Record<string, string>
export type Palette = { light: Tokens; dark: Tokens }

/** `white`: always white labels. `auto`: white or dark, whichever is readable. */
export type Label = "white" | "auto"

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n))

const toLinear = (v: number) =>
  v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4

const toGamma = (v: number) =>
  v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055

/** Accepts `#rgb`, `#rrggbb`, with or without the hash. Returns null if invalid. */
export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace(/^#/, "").toLowerCase()
  if (/^[0-9a-f]{3}$/.test(raw)) return "#" + [...raw].map((c) => c + c).join("")
  return /^[0-9a-f]{6}$/.test(raw) ? "#" + raw : null
}

function hexToLinear(hex: string) {
  return [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255))
}

function toLab([r, g, b]: number[]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, a, bb]
}

function hexToOklch(hex: string): Oklch {
  const [l, a, b] = toLab(hexToLinear(hex))
  return {
    l,
    c: Math.hypot(a, b),
    h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360,
  }
}

function oklchToLinear({ l, c, h }: Oklch) {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ]
}

/** Converts to hex, lowering chroma until the colour fits in sRGB. */
function toHex(color: Oklch): string {
  const l = clamp(color.l, 0, 1)
  let c = color.c
  let rgb = oklchToLinear({ l, c, h: color.h })
  while (c > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) {
    c = Math.max(0, c - 0.004)
    rgb = oklchToLinear({ l, c, h: color.h })
  }
  return (
    "#" +
    rgb
      .map((v) => Math.round(toGamma(clamp(v, 0, 1)) * 255))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  )
}

function luminance(hex: string) {
  const [r, g, b] = hexToLinear(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG contrast ratio between two hex colours, from 1 to 21. */
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Moves lightness in one direction until the ratio is met on every surface. */
function ensure(color: Oklch, surfaces: string[], ratio: number, step: number) {
  const next = { ...color }
  let hex = toHex(next)
  while (
    surfaces.some((s) => contrast(hex, s) < ratio) &&
    next.l > 0 &&
    next.l < 1
  ) {
    next.l = clamp(next.l + step, 0, 1)
    hex = toHex(next)
  }
  return hex
}

/** Readable text for a fill: white when it passes, otherwise a tinted dark. */
function textOn(fill: string, h: number) {
  if (contrast(fill, "#ffffff") >= 4.5) return "#ffffff"
  return ensure({ l: 0.27, c: 0.06, h }, [fill], 4.5, -0.01)
}

/**
 * The three tokens every pressable fill needs. White labels leave the fill
 * untouched. Auto labels darken a fill that only just misses 4.5:1 with white,
 * because dark text looks heavy on it.
 */
function fill(name: string, input: Oklch, label: Label): Tokens {
  const color = { ...input }
  let base = toHex(color)
  if (label === "auto" && contrast(base, "#ffffff") >= 3.4) {
    while (contrast(base, "#ffffff") < 4.5) {
      color.l -= 0.005
      base = toHex(color)
    }
  }
  return {
    [name]: base,
    [`${name}-foreground`]: label === "white" ? "#ffffff" : textOn(base, color.h),
    [`${name}-edge`]: toHex({ ...color, l: color.l - 0.14 }),
  }
}

// How red-green colour blind people see a colour (Machado et al., 2009).
const COLOUR_BLIND = [
  [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
]

/** A colour as seen with full colour vision, then with each kind of colour blindness. */
function views(hex: string) {
  const [r, g, b] = hexToLinear(hex)
  const seen = COLOUR_BLIND.map((matrix) =>
    matrix.map((row) => clamp(row[0] * r + row[1] * g + row[2] * b, 0, 1))
  )
  return [[r, g, b], ...seen].map(toLab)
}

type Views = ReturnType<typeof views>

/** How far apart two colours look, for full colour vision and at worst. */
function apart(a: Views, b: Views) {
  const [full, ...blind] = a.map((v, i) =>
    Math.hypot(...v.map((n, k) => (n - b[i][k]) * 100))
  )
  return { full, blind: Math.min(...blind) }
}

/** The same for two hex colours. */
export const difference = (a: string, b: string) => apart(views(a), views(b))

type Candidate = Oklch & { hex: string; views: Views }

const candidates = (levels: number[]): Candidate[] =>
  levels.flatMap((l) =>
    Array.from({ length: 24 }, (_, i) => i * 15)
      // Dark yellow is brown, which looks out of place here.
      .filter((h) => l >= 0.74 || h < 48 || h > 135)
      .map((h) => {
        const hex = toHex({ l, c: 0.2, h })
        return { ...hexToOklch(hex), h, hex, views: views(hex) }
      })
  )
const SERIES = {
  light: candidates([0.52, 0.58, 0.63, 0.68, 0.74]),
  dark: candidates([0.56, 0.62, 0.68, 0.74]),
}

/**
 * Colours for up to five series in a chart. The first is your own colour. Every
 * next one is a bright candidate that is easy to tell from those before it, above
 * all from its neighbour, also for colour blind people.
 */
function series(first: string, popHue: number, options: Candidate[]): Tokens {
  const picked = [{ hex: first, views: views(first) }]
  while (picked.length < 5) {
    let best = options[0]
    let top = -Infinity
    for (const option of options) {
      let distance = Infinity
      picked.forEach((other, i) => {
        const { full, blind } = apart(option.views, other.views)
        const neighbour = i === picked.length - 1
        distance = Math.min(distance, full / 17, blind / (neighbour ? 9 : 6))
      })
      const offPop = Math.abs(((option.h - popHue + 540) % 360) - 180)
      const score =
        // Past this distance, further apart is no longer better.
        Math.min(distance, 1) * 20 +
        option.c * 10 -
        Math.abs(option.l - 0.68) * 10 -
        (picked.length === 1 ? offPop / 30 : 0)
      if (score > top) [best, top] = [option, score]
    }
    picked.push(best)
  }
  return Object.fromEntries(picked.map(({ hex }, i) => [`chart-${i + 1}`, hex]))
}

const isGrey = (color: Oklch) => color.c < 0.03

function readSeed(input: string) {
  const hex = normalizeHex(input)
  if (!hex) throw new Error(`Invalid seed colour: ${input}`)
  const raw = hexToOklch(hex)
  // Very dark seeds are lightened, or there is no room for a darker edge.
  return { ...raw, l: Math.max(raw.l, 0.45) }
}

/**
 * Without `secondaryInput` the second colour contrasts with the seed. With one it
 * is used for `pop`, and tints `secondary`.
 */
export function generatePalette(
  seedInput: string,
  label: Label = "white",
  secondaryInput?: string | null
): Palette {
  const seed = readSeed(seedInput)
  const second = secondaryInput ? readSeed(secondaryInput) : null
  const grey = isGrey(seed)
  const popHue = second && !isGrey(second) ? second.h : (seed.h + 170) % 360
  // Neutrals take the cooler of the two hues: warm ones turn muddy when dark.
  const toCool = (h: number) => Math.abs(((h - 255 + 540) % 360) - 180)
  const neutralHue = toCool(seed.h) < toCool(popHue) ? seed.h : popHue
  const tint = (l: number, c: number): Oklch => ({
    l,
    c: grey ? 0 : c,
    h: neutralHue,
  })
  const paleSecond = (l: number, c: number): Oklch | null =>
    second && { l, c: isGrey(second) ? 0 : c, h: second.h }
  // Dark yellow is brown, so those keep the tint of the page in dark mode.
  const muddy = second !== null && !isGrey(second) && second.h >= 48 && second.h <= 135
  const danger: Oklch = { l: 0.57, c: 0.21, h: 25 }
  const success: Oklch = { l: 0.64, c: 0.17, h: 150 }
  const warning: Oklch = { l: 0.7, c: 0.17, h: 55 }

  function mode(n: {
    background: Oklch
    card: Oklch
    foreground: Oklch
    muted: Oklch
    mutedForeground: Oklch
    secondary: Oklch
    secondaryEdge: Oklch
    border: Oklch
    input: Oklch
    off: Oklch
    /** Lightness step that moves a colour away from the page. */
    away: number
  }): Tokens {
    const background = toHex(n.background)
    const card = toHex(n.card)
    const muted = toHex(n.muted)
    const secondary = toHex(n.secondary)
    const foreground = toHex(n.foreground)
    // A chosen colour stays as it is, unless it would vanish against a dark page.
    const visible = (color: Oklch) =>
      n.away > 0 ? hexToOklch(ensure(color, [background, card], 3, n.away)) : color
    const primary = visible(seed)
    const pop = second ? visible(second) : { l: 0.68, c: 0.16, h: popHue }

    return {
      background,
      foreground,
      card,
      "card-foreground": foreground,
      "card-edge": toHex(n.border),
      popover: card,
      "popover-foreground": foreground,
      ...fill("primary", primary, label),
      "primary-text": ensure(seed, [background, card, muted], 4.5, n.away),
      ...fill("pop", pop, label),
      secondary,
      "secondary-foreground": foreground,
      "secondary-edge": toHex(n.secondaryEdge),
      muted,
      "muted-foreground": ensure(
        n.mutedForeground,
        [background, card, muted, secondary],
        4.5,
        n.away
      ),
      accent: muted,
      "accent-foreground": foreground,
      ...fill("destructive", danger, label),
      "destructive-text": ensure(danger, [background, card, muted], 4.5, n.away),
      ...fill("success", success, label),
      ...fill("warning", warning, label),
      border: toHex(n.border),
      input: ensure(n.input, [background, card], 3, n.away),
      off: ensure(n.off, [background, card], 3, n.away),
      ring: ensure(seed, [background, card], 3, n.away),
      // A very light seed would vanish against a light card.
      ...series(
        n.away > 0 ? toHex(primary) : toHex({ ...primary, l: Math.min(primary.l, 0.82) }),
        popHue,
        n.away > 0 ? SERIES.dark : SERIES.light
      ),
    }
  }

  return {
    light: mode({
      background: tint(0.965, 0.024),
      card: tint(0.995, 0.004),
      foreground: tint(0.27, 0.055),
      muted: tint(0.93, 0.03),
      mutedForeground: tint(0.5, 0.05),
      secondary: paleSecond(0.91, 0.07) ?? tint(0.9, 0.045),
      secondaryEdge: paleSecond(0.78, 0.11) ?? tint(0.77, 0.07),
      border: tint(0.85, 0.045),
      input: tint(0.67, 0.15),
      off: tint(0.68, 0.06),
      away: -0.01,
    }),
    dark: mode({
      background: tint(0.21, 0.035),
      card: tint(0.27, 0.042),
      foreground: tint(0.96, 0.014),
      muted: tint(0.31, 0.045),
      mutedForeground: tint(0.75, 0.04),
      secondary: (!muddy && paleSecond(0.4, 0.07)) || tint(0.4, 0.06),
      secondaryEdge: (!muddy && paleSecond(0.3, 0.06)) || tint(0.3, 0.055),
      border: tint(0.38, 0.055),
      input: tint(0.64, 0.13),
      off: tint(0.55, 0.06),
      away: 0.01,
    }),
  }
}

export type Shape = { radius: number; depth: number }
export const DEFAULT_SHAPE: Shape = { radius: 18, depth: 5 }

/** Tokens that do not depend on the colour. */
export const MOTION: Tokens = {
  // Depth for small parts: checkboxes, tabs, tiny buttons.
  "depth-sm": "calc(var(--depth) * 0.6)",
  "ease-squish":
    "linear(0, 0.45 10%, 1.14 28%, 1.05 42%, 0.97 56%, 1.01 74%, 1)",
  // Springier: only for the few pixels a pressed control travels.
  "ease-release":
    "linear(0, 0.62 9%, 1 17%, 1.3 30%, 1.12 42%, 0.92 56%, 0.98 68%, 1.03 80%, 1)",
}

/** Token set as CSS, ready to paste into globals.css. */
export function toCss({ light, dark }: Palette, shape: Shape = DEFAULT_SHAPE) {
  const lines = (tokens: Tokens) =>
    Object.entries(tokens)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join("\n")
  return [
    `:root {`,
    `  --radius: ${shape.radius}px;`,
    `  --depth: ${shape.depth}px;`,
    lines(MOTION),
    lines(light),
    `}`,
    ``,
    `.dark {`,
    lines(dark),
    `}`,
  ].join("\n")
}

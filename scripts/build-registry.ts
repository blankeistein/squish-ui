/**
 * Generates registry.json (what the shadcn CLI installs) and app/theme.css
 * (what this site uses) from the same source, so they cannot drift apart.
 *
 *   npm run registry:build
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs"

import { BLOCKS } from "../lib/blocks"
import { COMPONENTS } from "../lib/components"
import { DEFAULT_SHAPE, generatePalette, MOTION, toCss } from "../lib/palette"
import { DEFAULT_SEED, REPO } from "../lib/site"

type Css = { [key: string]: string | Css }

const palette = generatePalette(DEFAULT_SEED)

// Components set data-press themselves (see pressable.tsx). Plain elements fall
// back to :active, and so does the keyboard.
const PRESSED =
  "&:is([data-press=down], :active:not([data-press]), :active:focus-visible):not(:disabled, [data-disabled])"

// Keep rules at most one level deep inside a utility. The shadcn CLI rewrites
// deeper nesting into invalid selectors when it installs them.
const css: Css = {
  "@keyframes squish-slide": {
    from: { translate: "-100%" },
    to: { translate: "300%" },
  },
  "@keyframes squish-hop": {
    "0%, 60%, 100%": { translate: "0 0" },
    "30%": { translate: "0 -90%" },
  },
  "@keyframes squish-flicker": {
    "0%, 100%": { scale: "1 1", rotate: "-1.5deg" },
    "30%": { scale: "0.96 1.06", rotate: "1.5deg" },
    "60%": { scale: "1.04 0.95", rotate: "0deg" },
  },
  "@keyframes squish-wiggle": {
    "0%, 72%, 100%": { rotate: "0deg" },
    "76%, 84%, 92%": { rotate: "-4deg" },
    "80%, 88%, 96%": { rotate: "4deg" },
  },
  "@utility squish-edge": {
    "box-shadow": "0 var(--depth) 0 0 var(--edge)",
  },
  "@utility squish-latched": {
    translate: "0 calc(var(--depth) / 2)",
    "box-shadow": "0 calc(var(--depth) / 2) 0 0 var(--edge)",
  },
  "@utility squish": {
    position: "relative",
    "touch-action": "manipulation",
    "-webkit-tap-highlight-color": "transparent",
    "box-shadow": "0 var(--depth) 0 0 var(--edge)",
    transition:
      "translate 340ms var(--ease-release), scale 340ms var(--ease-release), box-shadow 340ms var(--ease-release), background-color 120ms, filter 120ms",
    [PRESSED]: {
      translate: "0 var(--depth)",
      scale: "var(--squish-x, 1.03) var(--squish-y, 0.92)",
      "box-shadow": "0 0 0 0 var(--edge)",
      // Down is instant. All of the motion is in the release.
      transition: "none",
    },
    // The surface moves away from a pointer resting on its top rim. This keeps
    // that strip clickable, so the press is never lost.
    [`${PRESSED}::before`]: {
      content: '""',
      position: "absolute",
      inset: "calc(var(--depth) * -2) 0 auto",
      height: "calc(var(--depth) * 2)",
    },
    "@media (prefers-reduced-motion: reduce)": {
      "--squish-x": "1 !important",
      "--squish-y": "1 !important",
      transition: "none",
    },
  },
}

const themeVars = {
  "color-primary-edge": "var(--primary-edge)",
  "color-primary-text": "var(--primary-text)",
  "color-pop": "var(--pop)",
  "color-pop-foreground": "var(--pop-foreground)",
  "color-pop-edge": "var(--pop-edge)",
  "color-secondary-edge": "var(--secondary-edge)",
  "color-destructive-foreground": "var(--destructive-foreground)",
  "color-destructive-edge": "var(--destructive-edge)",
  "color-destructive-text": "var(--destructive-text)",
  "color-card-edge": "var(--card-edge)",
  "color-off": "var(--off)",
  "color-success": "var(--success)",
  "color-success-foreground": "var(--success-foreground)",
  "color-success-edge": "var(--success-edge)",
  "color-warning": "var(--warning)",
  "color-warning-foreground": "var(--warning-foreground)",
  "color-warning-edge": "var(--warning-edge)",
}

const components = [
  {
    name: "pressable",
    title: "Pressable",
    summary: "Instant press handling for any control.",
  },
  {
    name: "use-phone",
    title: "Use Phone",
    summary: "Tells whether the screen is as narrow as a phone.",
  },
  {
    name: "use-reorder",
    title: "Use Reorder",
    summary: "Lets rows glide to their new place when their order changes.",
  },
  {
    name: "highlighter",
    title: "Highlighter",
    summary: "Colours code in the browser or on the server.",
  },
  {
    name: "use-highlighted-code",
    title: "Use Highlighted Code",
    summary: "Coloured lines for a Code Block, also while the code grows.",
  },
  ...COMPONENTS,
]

/** Installed along, because the component is not much use without it. */
const COMPANIONS: Record<string, string[]> = {
  "code-block": ["highlighter", "use-highlighted-code"],
}

/** Reads what a component needs from its own imports, so the two never disagree. */
function dependenciesOf(files: string[], companions: string[] = []) {
  const packages = new Set<string>()
  const siblings = new Set<string>(companions)
  for (const file of files)
    for (const [, from] of readFileSync(file, "utf8").matchAll(/from "([^"]+)"/g)) {
      const sibling = from.match(/^@\/registry\/squish\/ui\/(.+)$/)
      if (sibling) siblings.add(sibling[1])
      // The rest of a block comes with it.
      else if (!/^(@\/|\.)/.test(from)) packages.add(from.match(/^(@[^/]+\/)?[^/]+/)![0])
    }
  packages.delete("react")
  packages.delete("next")
  return {
    dependencies: [...packages],
    registryDependencies: ["theme", ...siblings].map((n) => `${REPO}/${n}`),
  }
}

/** The page of a block, and its parts in a folder of their own. */
function blockFiles(name: string) {
  const folder = `registry/squish/blocks/${name}`
  const parts = `components/${name}`
  return [
    { path: `${folder}/page.tsx`, type: "registry:page", target: `app/${name}/page.tsx` },
    ...readdirSync(`${folder}/${parts}`)
      .sort()
      .map((file) => ({
        path: `${folder}/${parts}/${file}`,
        type: "registry:component",
        target: `${parts}/${file}`,
      })),
  ]
}

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "squish-ui",
  homepage: `https://github.com/${REPO}`,
  items: [
    {
      name: "theme",
      type: "registry:theme",
      title: "Squish theme",
      description: "Colour tokens, depth and the squish utilities.",
      cssVars: {
        theme: themeVars,
        light: {
          radius: `${DEFAULT_SHAPE.radius}px`,
          depth: `${DEFAULT_SHAPE.depth}px`,
          ...MOTION,
          ...palette.light,
        },
        dark: palette.dark,
      },
      css,
    },
    ...components.map(({ name, title, summary }) => {
      const path = `registry/squish/ui/${name}.tsx`
      return {
        name,
        type: "registry:ui",
        title,
        description: summary,
        ...dependenciesOf([path], COMPANIONS[name]),
        files: [{ path, type: "registry:ui" }],
      }
    }),
    ...BLOCKS.map(({ name, title, summary }) => {
      const files = blockFiles(name)
      return {
        name,
        type: "registry:block",
        title,
        description: summary,
        ...dependenciesOf(files.map(({ path }) => path)),
        files,
      }
    }),
  ],
}

function render(node: Css, indent = ""): string {
  return Object.entries(node)
    .map(([key, value]) =>
      typeof value === "string"
        ? `${indent}${key}: ${value};`
        : `${indent}${key} {\n${render(value, indent + "  ")}\n${indent}}`
    )
    .join("\n")
}

const colorNames = Object.keys(palette.light)
const themeCss = [
  "/* Generated by scripts/build-registry.ts. Do not edit by hand. */",
  toCss(palette),
  `@theme inline {\n${colorNames.map((n) => `  --color-${n}: var(--${n});`).join("\n")}\n}`,
  render(css),
].join("\n\n")

writeFileSync("registry.json", JSON.stringify(registry, null, 2) + "\n")
writeFileSync("app/theme.css", themeCss + "\n")
console.log(`Wrote registry.json (${registry.items.length} items) and app/theme.css`)

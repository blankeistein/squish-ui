/**
 * Generates registry.json (what the shadcn CLI installs) and app/theme.css
 * (what this site uses) from the same source, so they cannot drift apart.
 *
 *   npm run registry:build
 */
import { writeFileSync } from "node:fs"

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
  "color-success": "var(--success)",
  "color-success-foreground": "var(--success-foreground)",
  "color-success-edge": "var(--success-edge)",
  "color-warning": "var(--warning)",
  "color-warning-foreground": "var(--warning-foreground)",
  "color-warning-edge": "var(--warning-edge)",
}

const components = [
  ["pressable", "Pressable", "Instant press handling for any control.", true],
  ["button", "Button", "A keycap that drops and springs back.", true],
  ["card", "Card", "A raised surface with a solid edge.", false],
  ["switch", "Switch", "A sliding keycap that stretches while held.", true],
  ["radio-card", "Radio Card", "Large choices that stay pushed in.", true],
  ["input", "Input", "A sunken field, the opposite of a button.", true],
  ["select", "Select", "A key that stays down while its list is open.", true],
  ["slider", "Slider", "A small key that drops while you drag it.", true],
  ["checkbox", "Checkbox", "A small key that stays pushed in when ticked.", true],
  ["tabs", "Tabs", "One keycap slides under the active label.", true],
  ["badge", "Badge", "A flat label, so it never looks pressable.", true],
  ["dialog", "Dialog", "A card that bounces in over the page.", true],
  ["dropdown-menu", "Dropdown Menu", "Actions and options behind one key.", true],
  ["avatar", "Avatar", "A face or initials, alone or in a group.", true],
  ["accordion", "Accordion", "Cards that drop open when you press their title.", true],
  ["toast", "Toast", "Stacking messages with status, action and swipe.", true],
  ["tooltip", "Tooltip", "A flat label that pops up next to a control.", true],
  ["progress", "Progress", "A chunky bar with a springy fill.", true],
] as const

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
    ...components.map(([name, title, description, usesBase]) => ({
      name,
      type: "registry:ui",
      title,
      description,
      dependencies: [
        "cn",
        ...(usesBase ? ["@base-ui/react"] : []),
        ...(["badge", "button", "tabs"].includes(name)
          ? ["class-variance-authority"]
          : []),
        ...([
          "accordion",
          "checkbox",
          "dialog",
          "dropdown-menu",
          "select",
          "toast",
        ].includes(name)
          ? ["lucide-react"]
          : []),
      ],
      registryDependencies: [
        `${REPO}/theme`,
        ...([
          "accordion",
          "button",
          "checkbox",
          "radio-card",
          "select",
          "switch",
          "tabs",
        ].includes(name)
          ? [`${REPO}/pressable`]
          : []),
        ...(["dialog", "toast"].includes(name) ? [`${REPO}/button`] : []),
      ],
      files: [
        { path: `registry/squish/ui/${name}.tsx`, type: "registry:ui" },
      ],
    })),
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

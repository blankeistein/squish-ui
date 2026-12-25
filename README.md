![Squish UI, spelled out in six colourful keycaps](docs/banner.png)

# Squish UI

Open source [shadcn/ui](https://ui.shadcn.com) components with real depth: every
control drops when pressed and springs back. One seed colour recolours
everything. Built on Base UI and Tailwind CSS v4.

**[Try it live](https://squish-ui-eight.vercel.app/)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/components-dark.png">
  <img src="docs/components-light.png" alt="Buttons, radio cards, a card with a progress bar, slider and switches, an input, a select, tabs, checkboxes, badges and avatars in the Squish UI style">
</picture>

## Install

In a project that already uses shadcn/ui, add the theme once. It replaces your
current colour tokens, so commit first:

```bash
npx shadcn@latest add blankeistein/squish-ui/theme
```

Then add components: `accordion`, `avatar`, `badge`, `button`, `card`,
`checkbox`, `dialog`, `dropdown-menu`, `input`, `progress`, `radio-card`,
`select`, `slider`, `switch`, `tabs`, `toast` or `tooltip`.

```bash
npx shadcn@latest add blankeistein/squish-ui/button
```

![A dialog with an open select over an app, and a success toast in the corner](docs/overlays.png)

For toasts, wrap your app in `<Toaster>` once, then call
`toast.add({ title: "Saved", type: "success" })` from anywhere. For tooltips, wrap it in `<TooltipProvider>` so
they share one delay.

Adding a component without the theme step works, but keeps your existing
colours, so edges may not match their fills.

## Make it yours

Open the [playground](https://squish-ui-eight.vercel.app/), pick a seed colour,
depth and roundness, then choose **Copy theme** and replace the `:root` and
`.dark` tokens in your CSS.

Button labels are white by default, which looks playful but falls below the WCAG
AA contrast of 4.5:1 on bright fills such as yellow. Turn off **White labels** to
use dark text where it is needed for AA. All other text meets 4.5:1 for any seed.
With white labels your seed colour is used exactly as picked, except very dark
seeds, which are lightened so the edge stays visible. Dark mode may lighten a
seed so it stands out from the page.

| Token | Meaning |
| --- | --- |
| `--depth` | How far a control drops |
| `--*-edge` | The darker side below each fill |
| `--pop` | The contrasting second colour |

To give your own element the same press, add `squish` and an edge colour:

```tsx
<button className="squish bg-primary [--edge:var(--primary-edge)]">Press</button>
```

That uses `:active`, which touch browsers apply late. For an instant press, use
the `Pressable` button instead, or pass its `startPress` to `onPointerDown`.

The edge is a shadow, so it takes no layout space: leave at least `--depth` of
room below.

## Develop

```bash
npm install
npm run dev              # site on localhost:3000
npm test                 # contrast checks across 220 seed colours
npm run registry:build   # regenerate registry.json and app/theme.css
```

To publish a fork, set your repository in `lib/site.ts`, run
`npm run registry:build`, and update the install commands above.

## License

MIT. Not affiliated with shadcn/ui.

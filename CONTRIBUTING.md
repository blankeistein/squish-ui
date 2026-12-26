# Contributing

Thanks for helping! Bug reports, ideas and pull requests are all welcome. For
anything bigger than a fix, open an issue first so we can agree on the idea.

[Report a bug](https://github.com/blankeistein/squish-ui/issues/new?template=bug.yml)
with the form. It asks for your browser and phone model, because many bugs here
are about touch.

## Set up

You need Node.js 22 or newer.

```bash
npm install
npm run dev              # site on localhost:3000
```

| Folder | What is in it |
| --- | --- |
| `registry/squish/ui` | The components that people install |
| `registry/squish/blocks` | The example pages that people install |
| `examples` | The small examples in the docs |
| `lib` | The component list, the docs text and the theme generator |
| `app`, `components` | The website |
| `tests` | Checks of the code, and browser tests in `tests/browser` |

## Change a component

1. Edit it in `registry/squish/ui`.
2. Run `npm run registry:build` and `npm run docs:build`. They regenerate
   `registry.json`, `app/theme.css` and the code shown in the docs. Commit the
   results.

## Add a component

1. Write it in `registry/squish/ui`. Keep the names and props of the shadcn/ui
   version if there is one, so existing code keeps working.
2. List it in `lib/components.ts` and describe it in `lib/docs.ts`.
3. Put its examples in `examples`, named `<component>-<example>.tsx`.
4. Run the two build commands above. The tests tell you if you forgot a step.

## Add an example page

1. Put the page in `registry/squish/blocks/<name>/page.tsx` and its parts in
   `registry/squish/blocks/<name>/components/<name>`.
2. List it in `lib/blocks.ts` and show it in `app/examples/<name>/page.tsx`.
3. Run `npm run registry:build`.

## How things should feel

- **Raised means pressable.** Buttons and other controls have an edge and drop
  by `--depth` when pressed. Text fields are sunken instead.
- **Instant.** A press shows on touch down, not on release. Use `Pressable`, or
  its `startPress`.
- **Big enough for a thumb.** On phones, prefer a bottom sheet to a small popup.
- **Any colour.** Use the theme tokens, never a fixed colour. Check light and
  dark mode, and another seed colour.
- **Everyone.** It works with a keyboard and a screen reader, from right to left,
  and with reduced motion.

## Before you open a pull request

```bash
npm test
npm run lint
npm run typecheck
npm run test:prerender
npm run build
npm run test:browser     # after the build
```

`test:prerender` builds every example with `cacheComponents`, which new Next.js
projects turn on. It fails when a component reads the clock or a random value
while it renders.

The browser tests press, drag and swipe in Chromium, on a computer and a phone
screen. They also open every page to look for errors and things that do not fit.
Install the browser once with `npx playwright install chromium`. When you fix a
bug you can see or feel, add a test for it in `tests/browser`.

GitHub runs the same checks on every pull request.

Add a line to the top of [CHANGELOG.md](CHANGELOG.md), under `Unreleased`, if
people who use the components will notice your change. A screenshot or a short
recording helps a lot for anything visible.

## Releases

Versions follow [semantic versioning](https://semver.org). A major version means
that code using a component must change: a renamed prop, part or token. New looks
and new components are minor versions, and fixes are patches.

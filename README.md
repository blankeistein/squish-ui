![Squish UI, spelled out in six colourful keycaps](docs/banner.png)

# Squish UI

83 open source [shadcn/ui](https://ui.shadcn.com) components with real depth: every
control drops when pressed and springs back. One seed colour recolours
everything. Built on Base UI and Tailwind CSS v4.

**[Try it live](https://squish-ui-eight.vercel.app/)** or
**[read the docs](https://squish-ui-eight.vercel.app/docs)**

Making an app with Flutter? Use
[squish_ui](https://pub.dev/packages/squish_ui), with the same look and colours.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/components-dark.png">
  <img src="docs/components-light.png" alt="Buttons, radio cards, a card with a progress bar, slider and switches, inputs, a select, tabs, checkboxes, alerts, a text area, toggles, radio buttons, a loading placeholder, badges and avatars in the Squish UI style">
</picture>

## Install

In a project that already uses shadcn/ui, add the theme once. It replaces your
current colour tokens, so commit first:

```bash
npx shadcn@latest add blankeistein/squish-ui/theme
```

Then add the components you need:

```bash
npx shadcn@latest add blankeistein/squish-ui/button
```

The letters in the pictures are M PLUS Rounded 1c. The
[docs](https://squish-ui-eight.vercel.app/docs) show how to add them.

Each [component](https://squish-ui-eight.vercel.app/docs/components) has its own
page with examples and props:

| | |
| --- | --- |
| Actions | [Button](https://squish-ui-eight.vercel.app/docs/components/button), [Button Group](https://squish-ui-eight.vercel.app/docs/components/button-group), [Command](https://squish-ui-eight.vercel.app/docs/components/command), [Context Menu](https://squish-ui-eight.vercel.app/docs/components/context-menu), [Dropdown Menu](https://squish-ui-eight.vercel.app/docs/components/dropdown-menu), [Toggle](https://squish-ui-eight.vercel.app/docs/components/toggle), [Toggle Group](https://squish-ui-eight.vercel.app/docs/components/toggle-group) |
| Forms | [Calendar](https://squish-ui-eight.vercel.app/docs/components/calendar), [Checkbox](https://squish-ui-eight.vercel.app/docs/components/checkbox), [Color Picker](https://squish-ui-eight.vercel.app/docs/components/color-picker), [Combobox](https://squish-ui-eight.vercel.app/docs/components/combobox), [Date Picker](https://squish-ui-eight.vercel.app/docs/components/date-picker), [Field](https://squish-ui-eight.vercel.app/docs/components/field), [File Upload](https://squish-ui-eight.vercel.app/docs/components/file-upload), [Input](https://squish-ui-eight.vercel.app/docs/components/input), [Input Group](https://squish-ui-eight.vercel.app/docs/components/input-group), [Input OTP](https://squish-ui-eight.vercel.app/docs/components/input-otp), [Label](https://squish-ui-eight.vercel.app/docs/components/label), [Native Select](https://squish-ui-eight.vercel.app/docs/components/native-select), [Number Field](https://squish-ui-eight.vercel.app/docs/components/number-field), [Questionnaire](https://squish-ui-eight.vercel.app/docs/components/questionnaire), [Radio Card](https://squish-ui-eight.vercel.app/docs/components/radio-card), [Radio Group](https://squish-ui-eight.vercel.app/docs/components/radio-group), [Rating](https://squish-ui-eight.vercel.app/docs/components/rating), [Select](https://squish-ui-eight.vercel.app/docs/components/select), [Slider](https://squish-ui-eight.vercel.app/docs/components/slider), [Sortable List](https://squish-ui-eight.vercel.app/docs/components/sortable-list), [Switch](https://squish-ui-eight.vercel.app/docs/components/switch), [Textarea](https://squish-ui-eight.vercel.app/docs/components/textarea), [Time Picker](https://squish-ui-eight.vercel.app/docs/components/time-picker) |
| Display | [Accordion](https://squish-ui-eight.vercel.app/docs/components/accordion), [Aspect Ratio](https://squish-ui-eight.vercel.app/docs/components/aspect-ratio), [Audio Player](https://squish-ui-eight.vercel.app/docs/components/audio-player), [Avatar](https://squish-ui-eight.vercel.app/docs/components/avatar), [Badge](https://squish-ui-eight.vercel.app/docs/components/badge), [Card](https://squish-ui-eight.vercel.app/docs/components/card), [Carousel](https://squish-ui-eight.vercel.app/docs/components/carousel), [Chart](https://squish-ui-eight.vercel.app/docs/components/chart), [Code Block](https://squish-ui-eight.vercel.app/docs/components/code-block), [Collapsible](https://squish-ui-eight.vercel.app/docs/components/collapsible), [Data Table](https://squish-ui-eight.vercel.app/docs/components/data-table), [Direction](https://squish-ui-eight.vercel.app/docs/components/direction), [Item](https://squish-ui-eight.vercel.app/docs/components/item), [Kbd](https://squish-ui-eight.vercel.app/docs/components/kbd), [Leaderboard](https://squish-ui-eight.vercel.app/docs/components/leaderboard), [Resizable](https://squish-ui-eight.vercel.app/docs/components/resizable), [Scroll Area](https://squish-ui-eight.vercel.app/docs/components/scroll-area), [Separator](https://squish-ui-eight.vercel.app/docs/components/separator), [Table](https://squish-ui-eight.vercel.app/docs/components/table), [Typography](https://squish-ui-eight.vercel.app/docs/components/typography) |
| Navigation | [Breadcrumb](https://squish-ui-eight.vercel.app/docs/components/breadcrumb), [Lesson Path](https://squish-ui-eight.vercel.app/docs/components/lesson-path), [Menubar](https://squish-ui-eight.vercel.app/docs/components/menubar), [Navigation Menu](https://squish-ui-eight.vercel.app/docs/components/navigation-menu), [Pagination](https://squish-ui-eight.vercel.app/docs/components/pagination), [Sidebar](https://squish-ui-eight.vercel.app/docs/components/sidebar), [Stepper](https://squish-ui-eight.vercel.app/docs/components/stepper), [Tabs](https://squish-ui-eight.vercel.app/docs/components/tabs) |
| Feedback | [Alert](https://squish-ui-eight.vercel.app/docs/components/alert), [Confetti](https://squish-ui-eight.vercel.app/docs/components/confetti), [Empty](https://squish-ui-eight.vercel.app/docs/components/empty), [Progress](https://squish-ui-eight.vercel.app/docs/components/progress), [Progress Ring](https://squish-ui-eight.vercel.app/docs/components/progress-ring), [Reward Chest](https://squish-ui-eight.vercel.app/docs/components/reward-chest), [Skeleton](https://squish-ui-eight.vercel.app/docs/components/skeleton), [Sonner](https://squish-ui-eight.vercel.app/docs/components/sonner), [Spinner](https://squish-ui-eight.vercel.app/docs/components/spinner), [Streak](https://squish-ui-eight.vercel.app/docs/components/streak), [Toast](https://squish-ui-eight.vercel.app/docs/components/toast) |
| Overlays | [Alert Dialog](https://squish-ui-eight.vercel.app/docs/components/alert-dialog), [Dialog](https://squish-ui-eight.vercel.app/docs/components/dialog), [Drawer](https://squish-ui-eight.vercel.app/docs/components/drawer), [Hover Card](https://squish-ui-eight.vercel.app/docs/components/hover-card), [Popover](https://squish-ui-eight.vercel.app/docs/components/popover), [Sheet](https://squish-ui-eight.vercel.app/docs/components/sheet), [Tooltip](https://squish-ui-eight.vercel.app/docs/components/tooltip), [Tour](https://squish-ui-eight.vercel.app/docs/components/tour) |
| Chat | [Attachment](https://squish-ui-eight.vercel.app/docs/components/attachment), [Bubble](https://squish-ui-eight.vercel.app/docs/components/bubble), [Marker](https://squish-ui-eight.vercel.app/docs/components/marker), [Message](https://squish-ui-eight.vercel.app/docs/components/message), [Message Scroller](https://squish-ui-eight.vercel.app/docs/components/message-scroller), [Trace](https://squish-ui-eight.vercel.app/docs/components/trace) |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/more-dark.png">
  <img src="docs/more-light.png" alt="A calendar with a range of days, a list of people, a menu bar, a bar chart, chat bubbles, a code field, breadcrumbs, a questionnaire and a donut chart in the Squish UI style">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/play-dark.png">
  <img src="docs/play-light.png" alt="A winding path of levels, a flame with a 12 day streak, an open chest with gems, a star rating, a leaderboard, a stepper and an audio player in the Squish UI style">
</picture>

![A dialog with an open select over an app, and a success toast in the corner](docs/overlays.png)

For toasts, wrap your app in `<Toaster>` once, then call
`toast.add({ title: "Saved", type: "success" })` from anywhere. For tooltips, wrap it in `<TooltipProvider>` so
they share one delay.

Adding a component without the theme step works, but keeps your existing
colours, so edges may not match their fills.

## Update

Components are copied into your project, so you decide when to update. See what
is new in the [changelog](CHANGELOG.md), then compare a component with yours:

```bash
npx shadcn@latest add blankeistein/squish-ui/button --diff
```

Run it without `--diff` to replace your copy. Commit your own changes first.

## Examples

Whole pages made of the components, on [the examples page](https://squish-ui-eight.vercel.app/examples).
Each command adds one with every component it needs:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/examples-dark.png">
  <img src="docs/examples-light.png" alt="The dashboard on a computer, with the quiz and the chat on phones in front of it">
</picture>

| Example | Command |
| --- | --- |
| [Dashboard](https://squish-ui-eight.vercel.app/examples/dashboard) | `npx shadcn@latest add blankeistein/squish-ui/dashboard` |
| [Quiz](https://squish-ui-eight.vercel.app/examples/quiz) | `npx shadcn@latest add blankeistein/squish-ui/quiz` |
| [Chat](https://squish-ui-eight.vercel.app/examples/chat) | `npx shadcn@latest add blankeistein/squish-ui/chat` |

## Make it yours

Open the [playground](https://squish-ui-eight.vercel.app/), pick a main
colour, a secondary colour if you like, depth and roundness, then choose **Copy theme** and replace the `:root` and
`.dark` tokens in your CSS.

Button labels are white by default, which looks playful but falls below the WCAG
AA contrast of 4.5:1 on bright fills such as yellow. Turn off **White labels** to
use dark text where it is needed for AA. All other text meets 4.5:1 for any seed.
With white labels your colours are used exactly as picked, except very dark ones,
which are lightened so the edge stays visible. Dark mode may lighten a colour so
it stands out from the page.

| Token | Meaning |
| --- | --- |
| `--depth` | How far a control drops |
| `--*-edge` | The darker side below each fill |
| `--pop` | The secondary colour. It contrasts with the main colour until you pick one |
| `--secondary` | A pale version of the same |

To give your own element the same press, add `squish` and an edge colour:

```tsx
<button className="squish bg-primary [--edge:var(--primary-edge)]">Press</button>
```

That uses `:active`, which touch browsers apply late. For an instant press, use
the `Pressable` button instead, or pass its `startPress` to `onPointerDown`.

The edge is a shadow, so it takes no layout space: leave at least `--depth` of
room below.

## Contribute

Bug reports, ideas and pull requests are welcome.
[CONTRIBUTING.md](CONTRIBUTING.md) explains how to run the site and add a
component.

To publish a fork, set your repository in `lib/site.ts`, run
`npm run registry:build`, and update the install commands above.

## License

MIT. Not affiliated with shadcn/ui.

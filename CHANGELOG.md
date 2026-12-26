# Changelog

Components are copied into your project, so updates do not arrive by themselves.
[How to update](README.md#update).

## 1.1.1 (2026-12-26)

- Fixed: a page with a **Chart** or a **Calendar**, such as the dashboard example,
  did not build in new Next.js projects, which turn on `cacheComponents`. If you
  have one of these components, add it again.
- The docs show how to add the rounded letters, and what a **Code Block** on the
  server needs with `cacheComponents`.

## 1.1.0 (2026-12-26)

15 new components, which makes 83. Names and props from 1.0.0 stay the same.

- **Learning and playing.** Lesson Path with levels along a winding path,
  Leaderboard with a podium, Streak, Reward Chest and Confetti.
- **Forms.** Color Picker, Time Picker, Number Field, Rating, File Upload and
  Sortable List. The two pickers open as a bottom sheet on a phone.
- **And more.** Progress Ring, Stepper, Audio Player, and a Tour that lights up
  one thing at a time.
- **Brighter outlines** for fields, selects, checkboxes, radio cards and sliders.
  What you choose is outlined in your main colour.
- **A secondary colour of your own.** The playground and the colour menu let you
  pick it, for `--pop` and a pale `--secondary`. Without one it still contrasts
  with your main colour.
- New: `RadioCardIcon`, for an icon next to the title of a Radio Card.
- Fixed: the chat example compiles with older TypeScript settings.
- The website has a search, with Ctrl+K or a slash. It knows English and
  Indonesian words.
- There is a [version for Flutter](https://pub.dev/packages/squish_ui).

### Coming from 1.0.0

New components work next to the ones you have. The CLI adds what they need to your
theme and keeps your colours.

For the brighter outlines, pick your colours in the
[playground](https://squish-ui-eight.vercel.app/) and copy your theme again. In it
`--input` is now bright, and the new `--off` is what it was before. So update these
too, if you use them: Switch, Carousel, Input OTP, Scroll Area, Code Block and
Message Scroller. Adding `theme` with the CLI also works, but sets every colour back
to the yellow ones.

## 1.0.0 (2026-12-25)

The first release.

- **68 components** for actions, forms, display, navigation, feedback, overlays
  and chat, with the names and props of shadcn/ui.
- **Real depth.** Controls have an edge, drop when pressed and spring back.
- **Your colours.** One seed colour makes the whole theme, for light and dark
  mode. Choose it, the depth and the roundness in the
  [playground](https://squish-ui-eight.vercel.app/).
- **Made for phones too.** Presses show at once, and the date picker opens as a
  bottom sheet.
- **Three example pages** to install and build on: a dashboard, a quiz and a chat.
- Support for right to left, reduced motion, keyboards and screen readers.

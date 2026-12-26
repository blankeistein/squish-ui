import type { Metadata } from "next"

import { Article, Code, Section } from "@/components/docs/article"
import { Snippet } from "@/components/docs/preview"
import { ThemePanel } from "@/components/hero"

export const metadata: Metadata = {
  title: "Theming",
  description: "Pick your colours, depth and roundness, and copy the theme.",
  alternates: { canonical: "/docs/theming" },
}

const SECTIONS = ["Make a theme", "Secondary colour", "Label contrast", "Depth and roundness", "Edges", "Your own controls"]

const TOKENS = [
  ["--depth", "How far a control drops."],
  ["--depth-sm", "The same for small parts. It follows --depth."],
  ["--radius", "How round corners are."],
  ["--pop", "The secondary colour, bright."],
  ["--secondary", "The secondary colour, pale. Also the groove of a slider or progress bar."],
  ["--success, --warning", "Fills for status, next to the usual --destructive."],
  ["--primary-text, --destructive-text", "Those colours, adjusted to be readable as text."],
  ["--input, --off", "The bright outline of fields and choices, and the quiet colour of a switch that is off."],
  ["--chart-1 to --chart-5", "Series in a chart. The first is your main colour, and neighbours are easy to tell apart."],
  ["--*-edge", "The darker side below each fill, such as --primary-edge."],
]

export default function Page() {
  return (
    <Article
      title="Theming"
      intro="One colour makes the whole palette, in light and dark, and you can add a second. This site changes along, so you can judge it on real components."
      sections={SECTIONS}
    >
      <Section title={SECTIONS[0]}>
        <div className="pb-2">
          <ThemePanel narrow />
        </div>
        <p>
          Choose <b>Copy theme</b>, then replace the <Code>:root</Code> and{" "}
          <Code>.dark</Code> tokens in your CSS file with it.
        </p>
      </Section>
      <Section title={SECTIONS[1]}>
        <p>
          It is automatic at first: a colour that contrasts with your main colour.
          Pick your own and <Code>--pop</Code> becomes exactly that colour, while{" "}
          <Code>--secondary</Code> becomes a pale version of it. The page and its
          outlines take a hint of the cooler of your two colours. In dark mode a
          yellow or orange one leaves <Code>--secondary</Code> alone, as it would
          turn brown.
        </p>
        <p>
          <b>Reset</b> makes it automatic again.
        </p>
      </Section>
      <Section title={SECTIONS[2]}>
        <p>
          Labels on coloured buttons are white by default and your colours are
          used exactly as picked. That looks playful, but on bright colours such as
          yellow it falls below the WCAG AA contrast of 4.5:1. Turn off{" "}
          <b>White labels</b> to get dark text where it is needed. All other text
          meets 4.5:1 with any colour.
        </p>
      </Section>
      <Section title={SECTIONS[3]}>
        <p>Two values set the shape of every component.</p>
        <Snippet name="shape" />
        <dl className="divide-y-2 divide-border">
          {TOKENS.map(([name, text]) => (
            <div key={name} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[16rem_1fr]">
              <dt className="font-mono text-sm leading-relaxed font-normal">{name}</dt>
              <dd className="text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title={SECTIONS[4]}>
        <p>
          Each fill has an edge, the darker side you see below a key. When you
          change a fill by hand, change its edge too.
        </p>
        <Snippet name="edges" />
      </Section>
      <Section title={SECTIONS[5]}>
        <p>
          Give your own element the same press with the <Code>squish</Code> class
          and an edge colour.
        </p>
        <Snippet name="press" />
      </Section>
    </Article>
  )
}

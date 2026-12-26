import type { Metadata } from "next"
import Link from "next/link"

import { Article, Code, Section, TextLink } from "@/components/docs/article"
import { Install } from "@/components/docs/install"
import { Snippet } from "@/components/docs/preview"
import { REPO } from "@/lib/site"
import { buttonVariants } from "@/registry/squish/ui/button"

export const metadata: Metadata = {
  title: "Installation",
  description: "Add Squish UI to a project that uses shadcn/ui.",
  alternates: { canonical: "/docs" },
}

const SECTIONS = ["Before you start", "Add the theme", "Add a component", "The rounded letters", "Toasts and tooltips", "Update"]

export default function Page() {
  return (
    <Article
      title="Installation"
      intro="Squish UI is a set of shadcn/ui components. The code is copied into your project, so you own it and can change anything."
      sections={SECTIONS}
    >
      <Section title={SECTIONS[0]}>
        <p>
          You need a React project with Tailwind CSS v4 and shadcn/ui. If you do
          not have one yet, follow the{" "}
          <TextLink href="https://ui.shadcn.com/docs/installation">
            shadcn/ui installation guide
          </TextLink>{" "}
          first.
        </p>
      </Section>
      <Section title={SECTIONS[1]}>
        <p>
          Do this once. It replaces your current colour tokens, so commit your
          work first.
        </p>
        <Install items={["theme"]} />
      </Section>
      <Section title={SECTIONS[2]}>
        <p>Add only what you need. Anything it depends on comes along.</p>
        <Install items={["button"]} />
        <p>Then use it like any other component:</p>
        <Snippet name="use" />
        <p>
          The names and props match shadcn/ui, so existing code keeps working.
          The CLI asks before it overwrites a component you already have.
        </p>
      </Section>
      <Section title={SECTIONS[3]}>
        <p>
          The components use the font of your project. The one on this site is M
          PLUS Rounded 1c, which is free. With Next.js, load it in{" "}
          <Code>app/layout.tsx</Code> as <Code>--font-sans</Code>:
        </p>
        <Snippet name="font" />
        <p>
          In a new Next.js project all letters can turn into Times, because{" "}
          <Code>--font-sans</Code> has no value yet. This fixes that too.
        </p>
      </Section>
      <Section title={SECTIONS[4]}>
        <p>
          These two need a wrapper around your app: <Code>Toaster</Code> and{" "}
          <Code>TooltipProvider</Code>. Skip this if you do not use them.
        </p>
        <Snippet name="providers" />
      </Section>
      <Section title={SECTIONS[5]}>
        <p>
          The code is yours, so updates do not arrive by themselves. See what is
          new in the{" "}
          <TextLink href={`https://github.com/${REPO}/blob/main/CHANGELOG.md`}>changelog</TextLink>
          , then run the same command again. Add <Code>--diff</Code> to compare
          it with your copy first.
        </p>
      </Section>
      <div className="flex flex-wrap gap-x-4 gap-y-5">
        <Link href="/docs/components" className={buttonVariants()}>
          Browse components
        </Link>
        <Link href="/docs/theming" className={buttonVariants({ variant: "outline" })}>
          Choose your colours
        </Link>
      </div>
    </Article>
  )
}

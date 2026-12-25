import type { Metadata } from "next"

import { Code, Section, TextLink } from "@/components/docs/article"
import { Install } from "@/components/docs/install"
import { FRAME, Screen } from "@/components/docs/preview"
import { BLOCKS } from "@/lib/blocks"
import { COMPONENTS } from "@/lib/components"
import { REPO } from "@/lib/site"

export const metadata: Metadata = {
  title: "Examples",
  description: "Whole pages made of Squish UI components, ready to install.",
  alternates: { canonical: "/examples" },
}

export default function Page() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-10 pb-24 sm:px-8">
      <header className="flex flex-col gap-3">
        <h1 className="text-4xl leading-tight font-black">Examples</h1>
        <p className="text-lg text-pretty text-muted-foreground">
          Whole pages made of the components. Try them, then take the code as a start for your own.
        </p>
      </header>
      {BLOCKS.map(({ name, title, summary, parts }) => (
        <Section key={name} title={title}>
          <p>{summary}</p>
          <div className={FRAME}>
            <Screen src={`/examples/${name}`} title={title} />
          </div>
          <Install items={[name]} />
          <p>
            It adds a page at <Code>/{name}</Code>, its parts in{" "}
            <Code>components/{name}</Code> and every component it uses, such as{" "}
            {parts.map((part, i) => (
              <span key={part}>
                {i > 0 && (i === parts.length - 1 ? " and " : ", ")}
                <TextLink href={`/docs/components/${part}`}>
                  {COMPONENTS.find((c) => c.name === part)!.title}
                </TextLink>
              </span>
            ))}
            . The content is made up and sits in <Code>data.ts</Code>, ready to swap for yours.{" "}
            <TextLink
              href={`https://github.com/${REPO}/tree/main/registry/squish/blocks/${name}`}
            >
              See the code on GitHub
            </TextLink>
            .
          </p>
        </Section>
      ))}
    </main>
  )
}

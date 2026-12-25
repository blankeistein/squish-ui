import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Article, linkClass, Section, TextLink } from "@/components/docs/article"
import { Install } from "@/components/docs/install"
import { Preview, Snippet } from "@/components/docs/preview"
import { COMPONENTS, GROUPS } from "@/lib/components"
import { DOCS, type Prop } from "@/lib/docs"
import { REPO } from "@/lib/site"
import { buttonVariants } from "@/registry/squish/ui/button"
import { Toaster as SonnerToaster } from "@/registry/squish/ui/sonner"

type Props = PageProps<"/docs/components/[name]">

/** Any other name is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return COMPONENTS.map(({ name }) => ({ name }))
}

/** The order of the sidebar, so "next" is the one below. */
const ORDER = GROUPS.flatMap((group) => COMPONENTS.filter((c) => c.group === group))

function find(name: string) {
  const index = ORDER.findIndex((component) => component.name === name)
  if (index < 0) notFound()
  return { component: ORDER[index], index }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { component } = find((await params).name)
  return {
    title: component.title,
    description: DOCS[component.name].text,
    alternates: { canonical: `/docs/components/${component.name}` },
  }
}

export default async function Page({ params }: Props) {
  const { component, index } = find((await params).name)
  const doc = DOCS[component.name]
  const [main, ...more] = doc.examples
  const previous = ORDER[index - 1]
  const next = ORDER[index + 1]

  return (
    <Article
      title={component.title}
      intro={doc.text}
      sections={[
        "Installation",
        ...(doc.setup ? ["Setup"] : []),
        ...more.map((example) => example.title),
        ...(doc.props || doc.base || doc.uses ? ["Props"] : []),
      ]}
    >
      <Preview {...main} />
      {/* The other pages use our own Toast. */}
      {component.name === "sonner" && <SonnerToaster />}
      <Section title="Installation">
        <Install items={[component.name]} />
        <p>
          New here? <Link href="/docs" className={linkClass}>Add the theme first</Link>. You can
          also{" "}
          <TextLink href={`https://github.com/${REPO}/blob/main/registry/squish/ui/${component.name}.tsx`}>
            read the source
          </TextLink>
          .
        </p>
      </Section>
      {doc.setup && (
        <Section title="Setup">
          <p>{doc.setup.text}</p>
          <Snippet name={`setup-${component.name}`} />
        </Section>
      )}
      {more.map((example) => (
        <Section key={example.file} title={example.title}>
          {example.text && <p>{example.text}</p>}
          <Preview {...example} />
        </Section>
      ))}
      {doc.notes && (
        <div className="grid gap-2 rounded-(--radius) bg-muted p-5">
          {doc.notes.map((note) => (
            <p key={note} className="text-pretty">{note}</p>
          ))}
        </div>
      )}
      {(doc.props || doc.base || doc.uses) && (
        <Section title="Props">
          {doc.props && <PropList props={doc.props} />}
          {doc.uses && (
            <p>
              Everything else goes straight to {doc.uses.name}. See{" "}
              <TextLink href={doc.uses.href}>its documentation</TextLink>.
            </p>
          )}
          {doc.base && (
            <p>
              Everything else goes straight to Base UI. See{" "}
              <TextLink href={`https://base-ui.com/react/components/${doc.base}`}>
                its full list of props
              </TextLink>
              .
            </p>
          )}
        </Section>
      )}
      <nav aria-label="More components" className="flex flex-wrap justify-between gap-x-2 gap-y-4 border-t-2 border-border pt-8">
        {previous && (
          <Link href={`/docs/components/${previous.name}`} className={buttonVariants({ variant: "outline" })}>
            <ArrowLeftIcon /> {previous.title}
          </Link>
        )}
        {next && (
          <Link href={`/docs/components/${next.name}`} className={buttonVariants({ variant: "outline", className: "ml-auto" })}>
            {next.title} <ArrowRightIcon />
          </Link>
        )}
      </nav>
    </Article>
  )
}

function PropList({ props }: { props: Prop[] }) {
  const parts = [...new Set(props.map((prop) => prop.on))]

  return parts.map((part) => (
    <div key={part}>
      <h3 className="font-mono text-base">{part}</h3>
      <dl className="divide-y-2 divide-border">
        {props
          .filter((prop) => prop.on === part)
          .map((prop) => (
            <div key={prop.name} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[12rem_1fr]">
              <dt className="font-mono text-sm leading-relaxed font-normal text-primary-text">{prop.name}</dt>
              <dd>
                <p>{prop.text}</p>
                <p className="font-mono text-sm leading-relaxed font-normal text-muted-foreground">
                  {prop.type}
                  {prop.initial && `, default ${prop.initial}`}
                </p>
              </dd>
            </div>
          ))}
      </dl>
    </div>
  ))
}

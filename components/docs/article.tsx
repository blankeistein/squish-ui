import type * as React from "react"

export const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-")

/** One docs page: title, intro, content, and a list of its sections on wide screens. */
export function Article({
  title,
  intro,
  sections = [],
  children,
}: {
  title: string
  intro: string
  sections?: string[]
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-12">
      <main className="flex min-w-0 max-w-3xl flex-1 flex-col gap-12">
        <header className="flex flex-col gap-3">
          <h1 className="text-4xl leading-tight font-black">{title}</h1>
          <p className="text-lg text-pretty text-muted-foreground">{intro}</p>
        </header>
        {children}
      </main>
      {sections.length > 1 && (
        <aside className="sticky top-26 hidden max-h-[calc(100dvh-8rem)] w-52 shrink-0 self-start overflow-y-auto xl:block">
          <nav aria-label="On this page">
            <h2 className="pb-1 text-sm font-extrabold">On this page</h2>
            <ul className="text-sm">
              {sections.map((section) => (
                <li key={section}>
                  <a
                    href={`#${slug(section)}`}
                    className="block rounded-md py-1 text-muted-foreground hover:text-foreground focus-visible:outline-3 focus-visible:outline-ring"
                  >
                    {section}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </div>
  )
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section
      id={slug(title)}
      className="flex scroll-mt-26 flex-col gap-4 [&>p]:text-pretty [&>p]:text-muted-foreground"
    >
      <h2 className="text-2xl leading-tight font-extrabold">{title}</h2>
      {children}
    </section>
  )
}

export const linkClass =
  "rounded-sm font-bold text-primary-text underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"

export function TextLink(props: React.ComponentProps<"a">) {
  return <a className={linkClass} {...props} />
}

export function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.875em] font-normal text-foreground">
      {children}
    </code>
  )
}

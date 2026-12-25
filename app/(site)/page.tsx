import type { Metadata } from "next"
import Link from "next/link"

import { Examples } from "@/components/examples"
import { Gallery } from "@/components/gallery"
import { Hero, ThemePanel } from "@/components/hero"
import { COMPONENTS } from "@/lib/components"
import { REPO } from "@/lib/site"
import { buttonVariants } from "@/registry/squish/ui/button"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Page() {
  return (
    <>
      <Hero />
      <section aria-label="Theme" className="mx-auto -mt-14 max-w-6xl px-4 sm:px-8">
        <ThemePanel />
      </section>
      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-20 sm:px-8">
        <section className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className="text-3xl font-black sm:text-4xl">In a real app</h2>
            <Link href="/examples" className={buttonVariants({ variant: "outline" })}>
              Whole pages
            </Link>
          </div>
          <Examples />
        </section>
        <section className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="flex max-w-xl flex-col gap-2">
              <h2 className="text-3xl font-black sm:text-4xl">
                {COMPONENTS.length} components
              </h2>
              <p className="text-muted-foreground">
                Open one to try it, copy its code and see how to install it.
              </p>
            </div>
            <Link href="/docs" className={buttonVariants({ variant: "pop" })}>
              Install Squish UI
            </Link>
          </div>
          <Gallery />
        </section>
      </main>
      <footer className="bg-pop-edge text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-8 font-bold sm:px-8">
          <span>MIT licensed, built on shadcn/ui and Base UI</span>
          <a
            href={`https://github.com/${REPO}`}
            className="rounded-sm underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            Source on GitHub
          </a>
        </div>
      </footer>
    </>
  )
}

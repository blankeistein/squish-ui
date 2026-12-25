import type { Metadata } from "next"

import { ThemeSync } from "@/components/theme"
import { FULL_SCREEN } from "@/lib/docs"
import { EXAMPLES } from "@/lib/generated/code"

type Props = PageProps<"/view/[example]">

/** Any other name is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return FULL_SCREEN.map(({ file }) => ({ example: file }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { example } = await params
  const { title, component } = FULL_SCREEN.find(({ file }) => file === example)!
  return {
    title: `${component}: ${title}`,
    alternates: { canonical: `/docs/components/${example.split("-")[0]}` },
    robots: { index: false },
  }
}

/** An example that needs a whole screen, without the rest of the site. */
export default async function Page({ params }: Props) {
  const { default: Demo } = await EXAMPLES[(await params).example].load()

  return (
    <>
      <ThemeSync />
      <Demo />
    </>
  )
}

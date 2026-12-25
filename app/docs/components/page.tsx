import type { Metadata } from "next"

import { Article } from "@/components/docs/article"
import { Gallery } from "@/components/gallery"
import { COMPONENTS } from "@/lib/components"

export const metadata: Metadata = {
  title: "Components",
  description: `All ${COMPONENTS.length} Squish UI components.`,
  alternates: { canonical: "/docs/components" },
}

export default function Page() {
  return (
    <div className="[&_main]:max-w-none">
      <Article
        title="Components"
        intro={`All ${COMPONENTS.length} of them. Open one to try it, copy its code and see how to install it.`}
      >
        <Gallery />
      </Article>
    </div>
  )
}

import Link from "next/link"
import { CompassIcon } from "lucide-react"

import { SiteHeader } from "@/components/site-header"
import { buttonVariants } from "@/registry/squish/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "@/registry/squish/ui/empty"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-24">
        <Empty className="border-none">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CompassIcon />
            </EmptyMedia>
            <h1 className="text-3xl font-black">There is no page here</h1>
            <EmptyDescription>
              The link may be old. All components are listed on one page.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Link href="/docs/components" className={buttonVariants()}>
              See all components
            </Link>
          </EmptyContent>
        </Empty>
      </main>
    </>
  )
}

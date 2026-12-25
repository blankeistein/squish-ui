import type { Metadata } from "next"

import { ExampleFooter } from "@/components/example-footer"
import { Dashboard } from "@/registry/squish/blocks/dashboard/components/dashboard/dashboard"

export const metadata: Metadata = {
  title: "Dashboard example",
  description: "A cheerful dashboard for a bakery, made of Squish UI components.",
  alternates: { canonical: "/examples/dashboard" },
}

export default function Page() {
  return <Dashboard footer={<ExampleFooter />} />
}

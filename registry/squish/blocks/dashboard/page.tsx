import type { Metadata } from "next"

import { Dashboard } from "@/registry/squish/blocks/dashboard/components/dashboard/dashboard"
import { Toaster } from "@/registry/squish/ui/toast"

export const metadata: Metadata = { title: "Dashboard" }

export default function Page() {
  return (
    // Leave Toaster out when your layout already has it.
    <Toaster>
      <Dashboard />
    </Toaster>
  )
}

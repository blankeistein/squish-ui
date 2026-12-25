import type { Metadata } from "next"

import { Quiz } from "@/registry/squish/blocks/quiz/components/quiz/quiz"

export const metadata: Metadata = { title: "Quiz" }

export default function Page() {
  return <Quiz />
}

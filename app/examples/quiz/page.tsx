import type { Metadata } from "next"

import { ExampleFooter } from "@/components/example-footer"
import { Quiz } from "@/registry/squish/blocks/quiz/components/quiz/quiz"

export const metadata: Metadata = {
  title: "Quiz example",
  description: "A quiz with five kinds of questions, made of Squish UI components.",
  alternates: { canonical: "/examples/quiz" },
}

export default function Page() {
  return <Quiz footer={<ExampleFooter />} />
}

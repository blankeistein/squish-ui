import type { Metadata } from "next"

import { ExampleFooter } from "@/components/example-footer"
import { Chat } from "@/registry/squish/blocks/chat/components/chat/chat"

export const metadata: Metadata = {
  title: "Chat example",
  description: "A chat app with groups, reactions, files and replies, made of Squish UI components.",
  alternates: { canonical: "/examples/chat" },
}

export default function Page() {
  return <Chat footer={<ExampleFooter />} />
}

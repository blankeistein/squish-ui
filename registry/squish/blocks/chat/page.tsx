import type { Metadata } from "next"

import { Chat } from "@/registry/squish/blocks/chat/components/chat/chat"

export const metadata: Metadata = { title: "Chat" }

export default function Page() {
  return <Chat />
}

"use client"

import * as React from "react"
import { cn } from "cn"

import { useIsPhone } from "@/registry/squish/ui/use-phone"

import { ChatList } from "./chat-list"
import type { Draft } from "./composer"
import { CHATS, type Chat as ChatData, type Message } from "./data"
import { Thread } from "./thread"

const now = () =>
  new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })

let count = 0
const newId = () => `new-${++count}`

/** `footer` goes below the list of chats. */
export function Chat({ footer }: { footer?: React.ReactNode }) {
  const [chats, setChats] = React.useState(CHATS)
  const [current, setCurrent] = React.useState(CHATS[0].id)
  /** On a phone there is room for the list or for a chat, not for both. */
  const [inChat, setInChat] = React.useState(false)
  const [visited, setVisited] = React.useState(false)
  const isPhone = useIsPhone()
  const chat = chats.find(({ id }) => id === current)!

  /** The chat on the screen. Replies arrive later, so they look here. */
  const seen = React.useRef<string>(undefined)
  React.useEffect(() => {
    seen.current = !isPhone || inChat ? current : undefined
  }, [isPhone, inChat, current])

  const timers = React.useRef(new Map<string, number>())
  React.useEffect(() => {
    const running = timers.current
    return () => running.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const update = (id: string, change: (chat: ChatData) => Partial<ChatData>) =>
    setChats((chats) =>
      chats.map((chat) => (chat.id === id ? { ...chat, ...change(chat) } : chat))
    )

  /** Newest chat first. */
  const receive = (id: string, change: (chat: ChatData) => ChatData) =>
    setChats((chats) => [
      ...chats.filter((chat) => chat.id === id).map(change),
      ...chats.filter((chat) => chat.id !== id),
    ])

  const changeMessage = (id: string, change: (message: Message) => Message) =>
    update(current, ({ messages }) => ({
      messages: messages.map((message) => (message.id === id ? change(message) : message)),
    }))

  function open(id: string) {
    setCurrent(id)
    setInChat(true)
    setVisited(true)
    update(id, () => ({ unread: 0 }))
  }

  function back() {
    setInChat(false)
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(`[data-chat="${current}"]`)?.focus()
    )
  }

  function send(draft: Draft) {
    const message: Message = {
      id: newId(),
      from: "me",
      day: "Today",
      time: now(),
      ...draft,
    }
    receive(chat.id, (chat) => ({ ...chat, messages: [...chat.messages, message] }))
    answer(chat)
  }

  /** Someone reads it, types for a moment, and says something back. */
  function answer({ id, replies, used }: ChatData) {
    const reply = replies[used % replies.length]
    const wait = (ms: number, then: () => void) => {
      window.clearTimeout(timers.current.get(id))
      timers.current.set(id, window.setTimeout(then, ms))
    }
    wait(900, () => {
      update(id, ({ messages }) => {
        const last = messages.findLast(({ from }) => from === "me")
        return {
          typing: reply.from,
          messages: messages.map((message) =>
            message.from !== "me" ? message
            : message === last && reply.reaction
              ? { ...message, read: true, reactions: { [reply.reaction]: [reply.from] } }
              : { ...message, read: true }
          ),
        }
      })
      wait(900 + reply.text.length * 25, () => {
        const unseen = seen.current !== id
        const { from, text, choices } = reply
        receive(id, (chat) => ({
          ...chat,
          typing: undefined,
          used: used + 1,
          unread: unseen ? chat.unread + 1 : 0,
          messages: [
            ...chat.messages,
            { id: newId(), from, text, choices, day: "Today", time: now() },
          ],
        }))
      })
    })
  }

  return (
    <div className="flex h-dvh overflow-hidden">
      <ChatList
        chats={chats}
        current={current}
        onOpen={open}
        footer={footer}
        className={cn("w-full md:w-88 md:shrink-0", inChat && "max-md:hidden")}
      />
      <main
        key={current}
        className={cn(
          "flex min-w-0 flex-1 flex-col max-md:transition-[translate] max-md:duration-300 max-md:ease-[cubic-bezier(0.22,1,0.36,1)] max-md:starting:translate-x-1/3 motion-reduce:transition-none max-md:rtl:starting:-translate-x-1/3",
          !inChat && "max-md:hidden"
        )}
      >
        <Thread
          chat={chat}
          unread={chats.reduce((sum, { id, unread }) => sum + (id === current ? 0 : unread), 0)}
          takeFocus={visited}
          onBack={back}
          onSend={send}
          onReact={(id, emoji) =>
            changeMessage(id, (message) => {
              const people = message.reactions?.[emoji] ?? []
              return {
                ...message,
                reactions: {
                  ...message.reactions,
                  [emoji]: people.includes("me")
                    ? people.filter((person) => person !== "me")
                    : [...people, "me"],
                },
              }
            })
          }
          onDelete={(id) =>
            update(current, ({ messages }) => ({
              messages: messages.filter((message) => message.id !== id),
            }))
          }
          onMute={(muted) => update(current, () => ({ muted }))}
          onClear={() => update(current, () => ({ messages: [] }))}
        />
      </main>
    </div>
  )
}

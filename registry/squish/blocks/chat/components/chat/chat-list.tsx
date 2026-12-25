"use client"

import * as React from "react"
import { BellOffIcon, MessagesSquareIcon, SearchIcon, SearchXIcon } from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/registry/squish/ui/badge"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/squish/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/squish/ui/input-group"

import { PEOPLE, summaryOf, type Chat } from "./data"
import { Face } from "./face"

export function ChatList({
  chats,
  current,
  onOpen,
  footer,
  className,
}: {
  chats: Chat[]
  current: string
  onOpen: (id: string) => void
  footer?: React.ReactNode
  className?: string
}) {
  const [search, setSearch] = React.useState("")
  const query = search.trim().toLowerCase()
  const found = chats.filter(
    ({ name, messages }) =>
      name.toLowerCase().includes(query) ||
      messages.some(({ text }) => text?.toLowerCase().includes(query))
  )

  return (
    <aside
      className={cn(
        "flex min-h-0 flex-col border-border bg-card text-card-foreground md:border-e-2",
        className
      )}
    >
      <div className="grid gap-4 p-4">
        <h1 className="flex items-center gap-3 px-1 text-2xl font-black">
          <span className="grid size-10 place-items-center rounded-[calc(var(--radius)*0.65)] bg-primary text-primary-foreground">
            <MessagesSquareIcon className="size-6 stroke-[2.75]" />
          </span>
          Puddle
        </h1>
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Search chats"
            placeholder="Search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </InputGroup>
      </div>
      <nav aria-label="Chats" className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        <ul className="grid grid-cols-1 gap-1">
          {found.map((chat) => (
            <li key={chat.id}>
              <Row
                chat={chat}
                // Shows why a chat was found, when it is not the name.
                match={
                  query && !chat.name.toLowerCase().includes(query)
                    ? chat.messages.findLast(({ text }) => text?.toLowerCase().includes(query))
                    : undefined
                }
                current={chat.id === current}
                onOpen={() => onOpen(chat.id)}
              />
            </li>
          ))}
        </ul>
        {found.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchXIcon />
              </EmptyMedia>
              <EmptyTitle>Nothing found</EmptyTitle>
              <EmptyDescription>No chat mentions “{search.trim()}”.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </nav>
      {footer && <div className="border-t-2 border-border p-3">{footer}</div>}
    </aside>
  )
}

function Row({
  chat,
  match,
  current,
  onOpen,
}: {
  chat: Chat
  match?: Chat["messages"][number]
  current: boolean
  onOpen: () => void
}) {
  const last = match ?? chat.messages.at(-1)
  const who =
    last?.from === "me" ? "You: "
    : chat.people.length > 1 && last ? `${PEOPLE[last.from].name}: `
    : ""

  return (
    <button
      type="button"
      data-chat={chat.id}
      aria-current={current || undefined}
      onClick={onOpen}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-(--radius) px-3 py-3 text-start outline-hidden select-none hover:bg-muted focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring focus-visible:outline-solid",
        // On a phone the chat covers the list, so nothing there is current.
        current && "md:bg-secondary md:text-secondary-foreground"
      )}
    >
      <Face {...chat} />
      <span className="grid min-w-0 flex-1 grid-cols-1 gap-0.5">
        <span className="flex items-center gap-1.5">
          <span className="truncate font-extrabold">{chat.name}</span>
          {chat.muted && (
            <BellOffIcon aria-label="Muted" className="size-4 shrink-0 stroke-[2.75] text-muted-foreground" />
          )}
          {last && (
            <span className="ms-auto shrink-0 ps-2 text-sm text-muted-foreground">
              {last.day === "Today" ? last.time : last.day}
            </span>
          )}
        </span>
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "min-w-0 flex-1 truncate text-sm",
              chat.unread ? "font-bold" : "text-muted-foreground",
              chat.typing && "font-bold text-primary-text"
            )}
          >
            {chat.typing ? "Typing…" : last ? who + summaryOf(last) : "No messages"}
          </span>
          {chat.unread > 0 && (
            <Badge
              variant={chat.muted ? "secondary" : "default"}
              className="min-w-6 justify-center px-1.5"
            >
              {chat.unread}
              <span className="sr-only"> unread</span>
            </Badge>
          )}
        </span>
      </span>
    </button>
  )
}

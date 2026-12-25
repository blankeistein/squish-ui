"use client"

import * as React from "react"
import { ArrowLeftIcon, EllipsisIcon, TrashIcon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/registry/squish/ui/alert-dialog"
import { Badge } from "@/registry/squish/ui/badge"
import { Bubble, BubbleContent } from "@/registry/squish/ui/bubble"
import { Button } from "@/registry/squish/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"
import { Marker, MarkerContent } from "@/registry/squish/ui/marker"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@/registry/squish/ui/message-scroller"
import { Spinner } from "@/registry/squish/ui/spinner"

import { Composer, type Draft } from "./composer"
import { PEOPLE, type Chat, type Message } from "./data"
import { Face } from "./face"
import { MessageBlock, type MessageActions } from "./messages"

type ThreadProps = Omit<MessageActions, "onReply"> & {
  chat: Chat
  /** Unread messages in the other chats, for the button back on phones. */
  unread: number
  /** Not on the first visit, so the page does not take the focus. */
  takeFocus: boolean
  onBack: () => void
  onSend: (draft: Draft) => void
  onMute: (muted: boolean) => void
  onClear: () => void
}

/** Give it the id of the chat as `key`, so every chat starts at its end. */
export function Thread(props: ThreadProps) {
  return (
    <MessageScrollerProvider autoScroll defaultScrollPosition="end">
      <ThreadContent {...props} />
    </MessageScrollerProvider>
  )
}

/** Messages in a row from one person, on one day. */
function blocksOf(messages: Message[]) {
  const blocks: Message[][] = []
  for (const message of messages) {
    const last = blocks.at(-1)
    if (last && last[0].from === message.from && last[0].day === message.day) last.push(message)
    else blocks.push([message])
  }
  return blocks
}

function ThreadContent({
  chat,
  unread,
  takeFocus,
  onBack,
  onSend,
  onReact,
  onDelete,
  onMute,
  onClear,
}: ThreadProps) {
  const [replyTo, setReplyTo] = React.useState<string>()
  const [clearing, setClearing] = React.useState(false)
  const { scrollToEnd } = useMessageScroller()
  const input = React.useRef<HTMLTextAreaElement>(null)
  const heading = React.useRef<HTMLHeadingElement>(null)

  React.useEffect(() => {
    if (!takeFocus) return
    // On a phone the keyboard would jump up, so the focus goes to the name.
    if (window.matchMedia("(pointer: coarse)").matches) heading.current?.focus()
    else input.current?.focus()
  }, [takeFocus])

  const { messages, people } = chat
  const isGroup = people.length > 1
  const blocks = blocksOf(messages)
  const newest = messages.at(-1)
  const lastMine = messages.findLast(({ from }) => from === "me")
  const typing = chat.typing && PEOPLE[chat.typing]

  function send(draft: Draft) {
    onSend(draft)
    setReplyTo(undefined)
    requestAnimationFrame(() => scrollToEnd({ behavior: "smooth" }))
  }

  return (
    <>
      <header className="flex h-20 shrink-0 items-center gap-3 border-b-2 border-border bg-card px-3 text-card-foreground sm:px-5">
        <Button variant="ghost" size="icon" aria-label="Back to chats" className="relative w-11 md:hidden" onClick={onBack}>
          <ArrowLeftIcon className="rtl:rotate-180" />
          {unread > 0 && (
            <Badge className="absolute -end-0.5 -top-0.5 h-5 min-w-5 justify-center px-1 text-xs">
              {unread}
              <span className="sr-only"> unread</span>
            </Badge>
          )}
        </Button>
        <Face {...chat} />
        <div className="min-w-0 flex-1">
          <h2 ref={heading} tabIndex={-1} className="truncate text-xl leading-tight font-black outline-hidden">
            {chat.name}
          </h2>
          <p role="status" className="truncate text-sm text-muted-foreground">
            {typing
              ? `${typing.name} is typing…`
              : isGroup
                ? [...people.map((id) => PEOPLE[id].name), "you"].join(", ")
                : chat.online ? "Online" : "Away"}
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Chat options" />}>
            <EllipsisIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuCheckboxItem checked={!!chat.muted} onCheckedChange={onMute}>
              Mute
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              disabled={messages.length === 0}
              onClick={() => setClearing(true)}
            >
              <TrashIcon /> Clear chat
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <MessageScroller className="flex-1">
        <MessageScrollerViewport aria-label={`Messages with ${chat.name}`}>
          <MessageScrollerContent className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
            {messages.length === 0 && (
              <Marker className="m-auto justify-center">
                <MarkerContent>Nothing here yet. Say hello!</MarkerContent>
              </Marker>
            )}
            {blocks.map((block, i) => (
              <React.Fragment key={block[0].id}>
                {block[0].day !== blocks[i - 1]?.[0].day && (
                  <MessageScrollerItem>
                    <Marker variant="separator">
                      <MarkerContent>{block[0].day}</MarkerContent>
                    </Marker>
                  </MessageScrollerItem>
                )}
                <MessageScrollerItem messageId={block[0].id}>
                  <MessageBlock
                    messages={block}
                    all={messages}
                    isGroup={isGroup}
                    receipt={
                      lastMine && block.includes(lastMine) && lastMine === newest
                        ? lastMine.read ? "Read" : "Sent"
                        : undefined
                    }
                    onReact={onReact}
                    onReply={(id) => {
                      setReplyTo(id)
                      // The menu gives the focus back first.
                      setTimeout(() => input.current?.focus(), 50)
                    }}
                    onDelete={onDelete}
                  />
                </MessageScrollerItem>
              </React.Fragment>
            ))}
            {newest?.choices && !typing && (
              <MessageScrollerItem>
                <div className="flex flex-wrap justify-end gap-3 pb-1">
                  {newest.choices.map((text) => (
                    <Bubble key={text} align="end" variant="outline">
                      <BubbleContent
                        render={<button type="button" />}
                        onClick={() => send({ text })}
                      >
                        {text}
                      </BubbleContent>
                    </Bubble>
                  ))}
                </div>
              </MessageScrollerItem>
            )}
            {typing && (
              <MessageScrollerItem>
                <div className="flex items-end gap-3">
                  {isGroup && <Face size="sm" {...typing} />}
                  <Bubble variant="outline">
                    <BubbleContent>
                      <Spinner aria-hidden className="text-muted-foreground" />
                    </BubbleContent>
                  </Bubble>
                </div>
              </MessageScrollerItem>
            )}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>

      <Composer
        ref={input}
        name={chat.name}
        replyTo={messages.find(({ id }) => id === replyTo)}
        onCancelReply={() => setReplyTo(undefined)}
        onSend={send}
      />

      <AlertDialog open={clearing} onOpenChange={setClearing}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear this chat?</AlertDialogTitle>
            <AlertDialogDescription>
              All messages with {chat.name} go away, only for you.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep them</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={onClear}>
              Clear chat
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

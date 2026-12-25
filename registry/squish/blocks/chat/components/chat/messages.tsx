"use client"

import * as React from "react"
import { CopyIcon, FileTextIcon, ReplyIcon, SmilePlusIcon, TrashIcon } from "lucide-react"
import { cn } from "cn"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/registry/squish/ui/attachment"
import { Bubble, BubbleContent, BubbleReactions } from "@/registry/squish/ui/bubble"
import { Button } from "@/registry/squish/ui/button"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/squish/ui/context-menu"
import {
  Message as MessageRow,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/registry/squish/ui/message"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/squish/ui/popover"

import {
  isBigEmoji,
  PEOPLE,
  REACTIONS,
  summaryOf,
  type Message,
  type SharedFile,
} from "./data"
import { Face } from "./face"

const nameOf = (from: string) => (from === "me" ? "You" : PEOPLE[from].name)

export type MessageActions = {
  onReact: (id: string, emoji: string) => void
  onReply: (id: string) => void
  onDelete: (id: string) => void
}

/** Messages in a row from one person. */
export function MessageBlock({
  messages,
  all,
  isGroup,
  receipt,
  ...actions
}: MessageActions & {
  messages: Message[]
  /** To look up what a message answers. */
  all: Message[]
  isGroup: boolean
  /** Whether your newest message was read. Leave it out on the others. */
  receipt?: string
}) {
  const [{ from }] = messages
  const mine = from === "me"

  return (
    <MessageGroup>
      {messages.map((message, i) => {
        const last = i === messages.length - 1
        return (
          <MessageRow key={message.id} align={mine ? "end" : "start"}>
            {isGroup && !mine && (
              <MessageAvatar className="w-8 sm:w-12">
                {last && (
                  <>
                    <span className="sm:hidden"><Face size="sm" {...PEOPLE[from]} /></span>
                    <span className="max-sm:hidden"><Face {...PEOPLE[from]} /></span>
                  </>
                )}
              </MessageAvatar>
            )}
            <MessageContent>
              {i === 0 && isGroup && !mine && <MessageHeader>{nameOf(from)}</MessageHeader>}
              <MessageBody
                message={message}
                quoted={all.find(({ id }) => id === message.replyTo)}
                {...actions}
              />
              {last && (
                <MessageFooter>
                  {message.time}
                  {receipt && <span className="font-bold">{receipt}</span>}
                </MessageFooter>
              )}
            </MessageContent>
          </MessageRow>
        )
      })}
    </MessageGroup>
  )
}

function MessageBody({
  message,
  quoted,
  onReact,
  onReply,
  onDelete,
}: MessageActions & { message: Message; quoted?: Message }) {
  const { id, from, text, files = [], reactions = {} } = message
  const mine = from === "me"
  const big = text && !quoted && isBigEmoji(text)
  const used = Object.entries(reactions).filter(([, people]) => people.length > 0)

  return (
    <>
      {files.map((file) => (
        <FileCard key={file.name} file={file} />
      ))}
      {text && (
        <Bubble variant={big ? "ghost" : mine ? "default" : "outline"} className="max-w-[80%]">
          <ContextMenu>
            {/* End-click, or press and hold on a phone. */}
            <ContextMenuTrigger
              render={<BubbleContent className={cn(big && "text-6xl! leading-tight!")} />}
            >
              {quoted && (
                <span className="mb-1.5 block rounded-[calc(var(--radius)*0.5)] border-s-4 border-current bg-current/10 px-3 py-1.5 text-sm">
                  <span className="block font-bold">{nameOf(quoted.from)}</span>
                  <span className="line-clamp-2">{summaryOf(quoted)}</span>
                </span>
              )}
              <span className="whitespace-pre-wrap">{text}</span>
            </ContextMenuTrigger>
            <ContextMenuContent>
              <div className="flex">
                {REACTIONS.map((emoji) => (
                  <ContextMenuItem
                    key={emoji}
                    aria-label={`React with ${emoji}`}
                    className="px-2 text-2xl leading-none"
                    onClick={() => onReact(id, emoji)}
                  >
                    {emoji}
                  </ContextMenuItem>
                ))}
              </div>
              <ContextMenuSeparator />
              <ContextMenuItem onClick={() => onReply(id)}>
                <ReplyIcon /> Reply
              </ContextMenuItem>
              <ContextMenuItem onClick={() => navigator.clipboard?.writeText(text)}>
                <CopyIcon /> Copy
              </ContextMenuItem>
              {mine && (
                <ContextMenuItem variant="destructive" onClick={() => onDelete(id)}>
                  <TrashIcon /> Delete
                </ContextMenuItem>
              )}
            </ContextMenuContent>
          </ContextMenu>
          <HoverActions
            text={text}
            onReact={(emoji) => onReact(id, emoji)}
            onReply={() => onReply(id)}
          />
          {used.length > 0 && (
            <BubbleReactions align={mine ? "start" : "end"}>
              {used.map(([emoji, people]) => (
                <button
                  key={emoji}
                  type="button"
                  aria-pressed={people.includes("me")}
                  aria-label={`${emoji} from ${people.map(nameOf).join(", ")}`}
                  title={people.map(nameOf).join(", ")}
                  onClick={() => onReact(id, emoji)}
                  className="aria-pressed:text-primary-text"
                >
                  {emoji} {people.length}
                </button>
              ))}
            </BubbleReactions>
          )}
        </Bubble>
      )}
    </>
  )
}

/** Next to the bubble, for a mouse or a keyboard. On touch you hold the bubble. */
function HoverActions({
  text,
  onReact,
  onReply,
}: {
  text: string
  onReact: (emoji: string) => void
  onReply: () => void
}) {
  return (
    <div className="absolute start-full top-1/2 flex -translate-y-1/2 px-1 opacity-0 transition-opacity group-hover/bubble:opacity-100 group-data-[align=end]/message:start-auto group-data-[align=end]/message:end-full focus-within:opacity-100 has-data-popup-open:opacity-100 pointer-coarse:hidden">
      <Popover>
        <PopoverTrigger
          render={<Button variant="ghost" size="icon-sm" aria-label={`React to: ${text}`} />}
        >
          <SmilePlusIcon />
        </PopoverTrigger>
        <PopoverContent side="top" className="w-auto flex-row gap-0.5 p-1.5">
          {REACTIONS.map((emoji) => (
            <PopoverClose
              key={emoji}
              render={
                <Button variant="ghost" size="icon" aria-label={`React with ${emoji}`} />
              }
              className="text-2xl"
              onClick={() => onReact(emoji)}
            >
              {emoji}
            </PopoverClose>
          ))}
        </PopoverContent>
      </Popover>
      <Button variant="ghost" size="icon-sm" aria-label={`Reply to: ${text}`} onClick={onReply}>
        <ReplyIcon />
      </Button>
    </div>
  )
}

function FileCard({ file: { name, size, image, url } }: { file: SharedFile }) {
  if (image)
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="max-w-[80%] overflow-hidden rounded-(--radius) border-2 border-border outline-hidden focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={name} className="max-h-72 w-auto max-w-full object-contain" />
      </a>
    )

  return (
    <Attachment size="sm" className="max-w-[80%] mb-(--depth)">
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{name}</AttachmentTitle>
        <AttachmentDescription>{size}</AttachmentDescription>
      </AttachmentContent>
      {url && (
        <AttachmentTrigger
          aria-label={`Download ${name}`}
          render={<a href={url} download={name} />}
        />
      )}
    </Attachment>
  )
}

"use client"

import * as React from "react"
import { FileTextIcon, PaperclipIcon, SendIcon, SmileIcon, XIcon } from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/registry/squish/ui/attachment"
import { Button } from "@/registry/squish/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/registry/squish/ui/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/squish/ui/popover"

import { EMOJI, PEOPLE, sizeText, summaryOf, type Message, type SharedFile } from "./data"

export type Draft = Pick<Message, "text" | "files" | "replyTo">

export function Composer({
  name,
  replyTo,
  onCancelReply,
  onSend,
  ref,
}: {
  /** Who it goes to. */
  name: string
  replyTo?: Message
  onCancelReply: () => void
  onSend: (draft: Draft) => void
  ref: React.RefObject<HTMLTextAreaElement | null>
}) {
  const [text, setText] = React.useState("")
  const [files, setFiles] = React.useState<SharedFile[]>([])
  const picker = React.useRef<HTMLInputElement>(null)
  const empty = !text.trim() && files.length === 0

  function send() {
    if (empty) return
    onSend({
      text: text.trim() || undefined,
      files: files.length > 0 ? files : undefined,
      replyTo: replyTo?.id,
    })
    setText("")
    setFiles([])
    ref.current?.focus()
  }

  function addFiles(list: Iterable<File>) {
    const added = Array.from(list, (file) => ({
      name: file.name,
      size: sizeText(file.size),
      image: file.type.startsWith("image/"),
      url: URL.createObjectURL(file),
    }))
    setFiles((files) => [
      ...files,
      ...added.filter(({ name }) => files.every((file) => file.name !== name)),
    ])
    ref.current?.focus()
  }

  function insert(emoji: string) {
    const start = ref.current?.selectionStart ?? text.length
    const end = ref.current?.selectionEnd ?? text.length
    setText(text.slice(0, start) + emoji + text.slice(end))
    // After the new text is in, the cursor goes behind the emoji.
    requestAnimationFrame(() =>
      ref.current?.setSelectionRange(start + emoji.length, start + emoji.length)
    )
  }

  return (
    <form
      className="border-t-2 border-border bg-card px-3 pt-3 pb-[calc(0.75rem+var(--depth))] text-card-foreground"
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      <div className="mx-auto grid max-w-3xl gap-3">
        {replyTo && (
          <div className="flex items-center gap-3 rounded-[calc(var(--radius)*0.6)] border-s-4 border-primary bg-muted py-1.5 ps-3 pe-1.5">
            <p className="min-w-0 flex-1 text-sm">
              <span className="block font-bold">
                Reply to {replyTo.from === "me" ? "yourself" : PEOPLE[replyTo.from].name}
              </span>
              <span className="block truncate">{summaryOf(replyTo)}</span>
            </p>
            <Button variant="ghost" size="icon-sm" aria-label="Cancel the reply" onClick={onCancelReply}>
              <XIcon />
            </Button>
          </div>
        )}
        {files.length > 0 && (
          <AttachmentGroup>
            {files.map((file) => (
              <Attachment key={file.name} size="sm" className="max-w-64">
                <AttachmentMedia variant={file.image ? "image" : "icon"}>
                  {file.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={file.url} alt="" />
                  ) : (
                    <FileTextIcon />
                  )}
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{file.name}</AttachmentTitle>
                  <AttachmentDescription>{file.size}</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    aria-label={`Remove ${file.name}`}
                    onClick={() => {
                      if (file.url) URL.revokeObjectURL(file.url)
                      setFiles(files.filter((other) => other !== file))
                    }}
                  >
                    <XIcon />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            ))}
          </AttachmentGroup>
        )}
        <div className="flex items-end gap-2.5">
          <input
            ref={picker}
            type="file"
            multiple
            hidden
            aria-label="Files"
            onChange={(event) => {
              addFiles(event.target.files ?? [])
              // The same file can be picked again.
              event.target.value = ""
            }}
          />
          <InputGroup className="items-end!">
            <InputGroupAddon className="self-end pb-1">
              <InputGroupButton
                size="icon-sm"
                aria-label="Add a file"
                onClick={() => picker.current?.click()}
              >
                <PaperclipIcon />
              </InputGroupButton>
            </InputGroupAddon>
            <InputGroupTextarea
              ref={ref}
              rows={1}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onPaste={(event) => {
                if (event.clipboardData.files.length === 0) return
                event.preventDefault()
                addFiles(event.clipboardData.files)
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape" && replyTo) onCancelReply()
                if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
                // On a phone, Enter starts a new line and the button sends.
                if (window.matchMedia("(pointer: coarse)").matches) return
                event.preventDefault()
                send()
              }}
              placeholder="Write a message"
              aria-label={`Message to ${name}`}
              className="max-h-40 min-h-11 px-1.5 py-2.5"
            />
            <InputGroupAddon align="inline-end" className="self-end pb-1">
              <Popover>
                <PopoverTrigger
                  render={<InputGroupButton size="icon-sm" aria-label="Add an emoji" />}
                >
                  <SmileIcon />
                </PopoverTrigger>
                <PopoverContent
                  side="top"
                  align="end"
                  finalFocus={ref}
                  aria-label="Emoji"
                  className="grid w-auto grid-cols-8 gap-0 p-2 max-sm:grid-cols-6"
                >
                  {EMOJI.map((emoji) => (
                    <Button
                      key={emoji}
                      variant="ghost"
                      size="icon-sm"
                      aria-label={emoji}
                      className="h-11 w-11 text-2xl"
                      onClick={() => insert(emoji)}
                    >
                      {emoji}
                    </Button>
                  ))}
                </PopoverContent>
              </Popover>
            </InputGroupAddon>
          </InputGroup>
          <Button type="submit" size="icon" aria-label="Send" disabled={empty} focusableWhenDisabled>
            <SendIcon className="rtl:-scale-x-100" />
          </Button>
        </div>
      </div>
    </form>
  )
}

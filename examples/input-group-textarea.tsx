"use client"

import * as React from "react"
import { ImageIcon, SmileIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/squish/ui/input-group"

const limit = 140

export default function Example() {
  const [text, setText] = React.useState("")

  return (
    <InputGroup className="max-w-sm">
      <InputGroupTextarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        maxLength={limit}
        placeholder="Say something nice"
        aria-label="Comment"
      />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-sm" aria-label="Add a photo">
          <ImageIcon />
        </InputGroupButton>
        <InputGroupButton size="icon-sm" aria-label="Add an emoji">
          <SmileIcon />
        </InputGroupButton>
        <InputGroupText className="ml-auto pr-1 text-sm tabular-nums">
          {limit - text.length}
        </InputGroupText>
        <InputGroupButton variant="pop" disabled={!text.trim()}>
          Post
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

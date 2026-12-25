"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/registry/squish/ui/attachment"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/registry/squish/ui/dialog"

const all = ["bear", "cat", "frog"]

export default function Example() {
  const [names, setNames] = React.useState(all)
  const [open, setOpen] = React.useState(false)
  const [shown, setShown] = React.useState(all[0])

  return (
    <div className="w-full max-w-md">
      <AttachmentGroup>
        {names.map((name) => (
          <Attachment key={name} orientation="vertical">
            <AttachmentMedia variant="image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/faces/${name}.svg`} alt="" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{name}.svg</AttachmentTitle>
            </AttachmentContent>
            <AttachmentTrigger
              aria-label={`Open ${name}.svg`}
              onClick={() => {
                setShown(name)
                setOpen(true)
              }}
            />
            <AttachmentActions>
              <AttachmentAction
                variant="outline"
                size="icon-xs"
                aria-label={`Remove ${name}.svg`}
                onClick={() => setNames(names.filter((other) => other !== name))}
              >
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ))}
      </AttachmentGroup>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{shown}.svg</DialogTitle>
          </DialogHeader>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/faces/${shown}.svg`} alt="" className="mx-auto w-48 rounded-(--radius)" />
        </DialogContent>
      </Dialog>
    </div>
  )
}

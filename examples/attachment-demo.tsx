"use client"

import * as React from "react"
import { FileTextIcon, RotateCwIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/registry/squish/ui/attachment"
import { Progress } from "@/registry/squish/ui/progress"
import { Spinner } from "@/registry/squish/ui/spinner"

export default function Example() {
  const [failed, setFailed] = React.useState(true)

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Attachment className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Grandma’s apple pie.pdf</AttachmentTitle>
          <AttachmentDescription>PDF, 1.2 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove Grandma’s apple pie.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="uploading" className="w-full">
        <AttachmentMedia>
          <Spinner aria-label="Uploading" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Oven times.xlsx</AttachmentTitle>
          <Progress value={62} aria-label="Uploading Oven times.xlsx" />
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Cancel Oven times.xlsx">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state={failed ? "error" : "done"} className="w-full">
        <AttachmentMedia>{failed ? <TriangleAlertIcon /> : <FileTextIcon />}</AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Whole cake.mov</AttachmentTitle>
          <AttachmentDescription>{failed ? "Larger than 50 MB" : "Movie, 48 MB"}</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Try Whole cake.mov again" onClick={() => setFailed(false)}>
            <RotateCwIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </div>
  )
}

import { MusicIcon, PlusIcon } from "lucide-react"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/registry/squish/ui/attachment"

const sizes = ["default", "sm", "xs"] as const

export default function Example() {
  return (
    <div className="flex flex-col items-start gap-4">
      {sizes.map((size) => (
        <Attachment key={size} size={size}>
          <AttachmentMedia>
            <MusicIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Rain on a tent.mp3</AttachmentTitle>
            {size !== "xs" && <AttachmentDescription>3 min 40 s</AttachmentDescription>}
          </AttachmentContent>
        </Attachment>
      ))}
      <Attachment state="idle">
        <AttachmentMedia>
          <PlusIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Add a song</AttachmentTitle>
          <AttachmentDescription>MP3 or WAV</AttachmentDescription>
        </AttachmentContent>
        <AttachmentTrigger aria-label="Add a song" />
      </Attachment>
    </div>
  )
}

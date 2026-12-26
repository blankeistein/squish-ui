"use client"

import * as React from "react"
import { CameraIcon } from "lucide-react"

import {
  FileUpload,
  FileUploadDescription,
  FileUploadIcon,
  FileUploadItem,
  FileUploadList,
  FileUploadTitle,
} from "@/registry/squish/ui/file-upload"

export default function Example() {
  const [photo, setPhoto] = React.useState<File>()
  const [wrong, setWrong] = React.useState(false)

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <FileUpload
        accept="image/*"
        aria-invalid={wrong}
        onFiles={([file]) => {
          setPhoto(file)
          setWrong(false)
        }}
        onReject={() => setWrong(true)}
      >
        <FileUploadIcon className="bg-pop text-pop-foreground">
          <CameraIcon />
        </FileUploadIcon>
        <FileUploadTitle>{photo ? "Pick another photo" : "Pick a photo"}</FileUploadTitle>
        <FileUploadDescription>
          {wrong ? "That is not one photo. Try again." : "Of you, or your cat"}
        </FileUploadDescription>
      </FileUpload>
      {photo && (
        <FileUploadList aria-label="Your photo">
          <FileUploadItem file={photo} onRemove={() => setPhoto(undefined)} />
        </FileUploadList>
      )}
    </div>
  )
}

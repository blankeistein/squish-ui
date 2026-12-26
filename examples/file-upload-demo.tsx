"use client"

import * as React from "react"

import {
  FileUpload,
  FileUploadDescription,
  FileUploadIcon,
  FileUploadItem,
  FileUploadList,
  FileUploadTitle,
} from "@/registry/squish/ui/file-upload"

type Upload = { id: string; file: File; progress?: number; error?: string }

const REASONS = {
  type: "Not a photo or PDF",
  size: "Larger than 5 MB",
  count: "One file at a time",
}

export default function Example() {
  const [uploads, setUploads] = React.useState<Upload[]>([])
  const busy = uploads.some(({ progress }) => progress !== undefined && progress < 100)

  // Plays an upload. Send the files to your server here instead.
  React.useEffect(() => {
    if (!busy) return
    const timer = setInterval(() => {
      setUploads((all) =>
        all.map((upload) =>
          upload.progress === undefined
            ? upload
            : { ...upload, progress: Math.min(100, upload.progress + 5 + Math.random() * 20) }
        )
      )
    }, 300)
    return () => clearInterval(timer)
  }, [busy])

  const add = (added: Omit<Upload, "id">[]) =>
    setUploads((all) => [...all, ...added.map((upload) => ({ id: crypto.randomUUID(), ...upload }))])

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <FileUpload
        multiple
        accept="image/*,.pdf"
        maxSize={5_000_000}
        onFiles={(files) => add(files.map((file) => ({ file, progress: 0 })))}
        onReject={(rejected) =>
          add(rejected.map(({ file, reason }) => ({ file, error: REASONS[reason] })))
        }
      >
        <FileUploadIcon />
        <FileUploadTitle>Add your recipes</FileUploadTitle>
        <FileUploadDescription>Photos or PDFs, up to 5 MB each</FileUploadDescription>
      </FileUpload>
      {uploads.length > 0 && (
        <FileUploadList aria-label="Your files">
          {uploads.map(({ id, ...upload }) => (
            <FileUploadItem
              key={id}
              {...upload}
              onRemove={() => setUploads((all) => all.filter((other) => other.id !== id))}
            />
          ))}
        </FileUploadList>
      )}
    </div>
  )
}

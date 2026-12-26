"use client"

import * as React from "react"
import { CloudUploadIcon, FileIcon, TriangleAlertIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/registry/squish/ui/attachment"
import { Pressable } from "@/registry/squish/ui/pressable"
import { Progress } from "@/registry/squish/ui/progress"

type RejectedFile = { file: File; reason: "type" | "size" | "count" }

/** Whether a file fits an `accept` such as "image/*,.pdf". */
function accepts(file: File, accept?: string) {
  const wanted = accept?.split(",").map((part) => part.trim().toLowerCase()).filter(Boolean)
  if (!wanted?.length) return true
  const type = file.type.toLowerCase()
  return wanted.some((part) =>
    part.startsWith(".")
      ? file.name.toLowerCase().endsWith(part)
      : part.endsWith("/*")
        ? type.startsWith(part.slice(0, -1))
        : type === part
  )
}

function formatBytes(bytes: number) {
  if (bytes < 1000) return `${bytes} B`
  const units = ["KB", "MB", "GB", "TB"]
  const power = Math.min(units.length, Math.floor(Math.log10(bytes) / 3))
  const amount = bytes / 1000 ** power
  return `${amount < 10 && power > 1 ? amount.toFixed(1) : Math.round(amount)} ${units[power - 1]}`
}

/**
 * A big key to press or drop files on. It hands you the files, and leaves the
 * upload itself to you.
 */
function FileUpload({
  className,
  accept,
  multiple = false,
  maxSize,
  onFiles,
  onReject,
  disabled,
  children,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Pressable>, "className"> & {
  className?: string
  /** As on a file input, such as "image/*,.pdf". */
  accept?: string
  multiple?: boolean
  /** In bytes. */
  maxSize?: number
  onFiles?: (files: File[]) => void
  onReject?: (rejected: RejectedFile[]) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [over, setOver] = React.useState(false)

  function take(all: File[]) {
    const files: File[] = []
    const rejected: RejectedFile[] = []
    for (const file of all) {
      if (!accepts(file, accept)) rejected.push({ file, reason: "type" })
      else if (maxSize !== undefined && file.size > maxSize) rejected.push({ file, reason: "size" })
      else if (!multiple && files.length) rejected.push({ file, reason: "count" })
      else files.push(file)
    }
    if (files.length) onFiles?.(files)
    if (rejected.length) onReject?.(rejected)
  }

  return (
    <>
      <Pressable
        data-slot="file-upload"
        data-over={over ? "" : undefined}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) inputRef.current?.click()
        }}
        onDragEnter={(event) => {
          event.preventDefault()
          setOver(true)
        }}
        onDragOver={(event) => {
          event.preventDefault()
          event.dataTransfer.dropEffect = "copy"
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          // A folder also looks like a file, but there is nothing in it to read.
          const items = Array.from(event.dataTransfer.items)
          const files = items.filter(
            (item) => item.kind === "file" && !item.webkitGetAsEntry?.()?.isDirectory
          )
          take(files.flatMap((item) => item.getAsFile() ?? []))
        }}
        className={cn(
          "group/file-upload squish flex w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-[calc(var(--radius)*1.3)] border-2 border-input bg-card px-6 py-9 text-center text-card-foreground outline-none select-none [--edge:var(--input)] [--squish-x:1.01] [--squish-y:0.97] hover:bg-accent",
          "after:pointer-events-none after:absolute after:inset-2 after:rounded-[calc(var(--radius)*1.3-8px)] after:border-3 after:border-dashed after:border-border data-over:after:border-primary aria-invalid:after:border-destructive",
          "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
          "aria-invalid:border-destructive aria-invalid:[--edge:var(--destructive)]",
          "data-over:squish-latched data-over:border-primary data-over:bg-accent data-over:[--edge:var(--primary-edge)]",
          "disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
      </Pressable>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden
        className="hidden"
        onChange={(event) => {
          take(Array.from(event.target.files ?? []))
          // So the same file can be picked again.
          event.target.value = ""
        }}
      />
    </>
  )
}

function FileUploadIcon({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="file-upload-icon"
      className={cn(
        "mb-2 grid size-16 place-items-center rounded-full bg-primary text-primary-foreground transition-[translate,scale] duration-300 ease-(--ease-release) group-data-over/file-upload:-translate-y-2 group-data-over/file-upload:scale-110 motion-reduce:transition-none [&_.lucide]:stroke-[2.75] [&_svg:not([class*='size-'])]:size-8",
        className
      )}
      {...props}
    >
      {children ?? <CloudUploadIcon />}
    </span>
  )
}

function FileUploadTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="file-upload-title"
      className={cn("text-lg font-extrabold", className)}
      {...props}
    />
  )
}

function FileUploadDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="file-upload-description"
      className={cn("font-medium text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

/** The files, one below the other. Give it an `aria-label`. */
function FileUploadList({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="file-upload-list"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    />
  )
}

/** One file, with a preview when it is a picture. */
function FileUploadItem({
  className,
  file,
  progress,
  error,
  onRemove,
  removeLabel = `Remove ${file.name}`,
  ...props
}: Omit<React.ComponentProps<"li">, "children"> & {
  file: File
  /** From 0 to 100. Leave it out before and after the upload. */
  progress?: number
  /** What went wrong. */
  error?: React.ReactNode
  onRemove?: () => void
  removeLabel?: string
}) {
  const uploading = !error && progress !== undefined && progress < 100
  const preview = React.useCallback(
    (image: HTMLImageElement | null) => {
      if (!image) return
      const url = URL.createObjectURL(file)
      image.src = url
      return () => URL.revokeObjectURL(url)
    },
    [file]
  )

  return (
    <li data-slot="file-upload-item" className={cn("min-w-0", className)} {...props}>
      <Attachment
        state={error ? "error" : uploading ? "uploading" : "done"}
        className="w-full transition-[scale,opacity] duration-300 ease-(--ease-release) motion-reduce:transition-none starting:scale-90 starting:opacity-0"
      >
        <AttachmentMedia variant={!error && file.type.startsWith("image/") ? "image" : "icon"}>
          {error ? (
            <TriangleAlertIcon />
          ) : file.type.startsWith("image/") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img ref={preview} alt="" />
          ) : (
            <FileIcon />
          )}
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{file.name}</AttachmentTitle>
          {uploading ? (
            <Progress value={progress} aria-label={file.name} />
          ) : (
            <AttachmentDescription>{error ?? formatBytes(file.size)}</AttachmentDescription>
          )}
        </AttachmentContent>
        {onRemove && (
          <AttachmentActions>
            <AttachmentAction aria-label={removeLabel} onClick={onRemove}>
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        )}
      </Attachment>
    </li>
  )
}

export {
  FileUpload,
  FileUploadDescription,
  FileUploadIcon,
  FileUploadItem,
  FileUploadList,
  FileUploadTitle,
  formatBytes,
}
export type { RejectedFile }

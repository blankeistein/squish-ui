"use client"

import { cn } from "cn"
import {
  CheckIcon,
  InfoIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"
import { Toaster as SonnerToaster, type ToasterProps } from "sonner"

import { buttonVariants } from "@/registry/squish/ui/button"

function icon(Icon: LucideIcon, color: string, spin = false) {
  return (
    <span className={cn("grid size-9 place-items-center rounded-full", color)}>
      <Icon
        aria-hidden
        className={cn(
          "size-5 stroke-3",
          spin && "animate-spin motion-reduce:animate-none"
        )}
      />
    </span>
  )
}

/** Each status has its own shape as well as its own colour. */
const ICONS: ToasterProps["icons"] = {
  success: icon(CheckIcon, "bg-success text-success-foreground"),
  info: icon(InfoIcon, "bg-pop text-pop-foreground"),
  warning: icon(TriangleAlertIcon, "bg-warning text-warning-foreground"),
  error: icon(XIcon, "bg-destructive text-destructive-foreground"),
  loading: icon(LoaderCircleIcon, "bg-secondary text-secondary-foreground", true),
  close: <XIcon aria-hidden />,
}

// Sonner's own stylesheet has no layer, so it wins without the exclamation marks.
const CLASS_NAMES = {
  toast: cn(
    "flex w-(--width) items-center gap-3 rounded-[calc(var(--radius)*1.2)] border-2 border-border bg-card p-4 text-base text-card-foreground shadow-[0_var(--depth)_0_0_var(--card-edge)]! select-none",
    "focus-visible:outline-3! focus-visible:outline-offset-[calc(var(--depth)+2px)]! focus-visible:outline-ring! focus-visible:outline-solid!",
    // Those behind the front one only show their edge.
    "data-[expanded=false]:data-[front=false]:*:opacity-0"
  ),
  icon: "relative grid size-9 shrink-0 place-items-center",
  content: "flex min-w-0 flex-1 flex-col gap-0.5",
  title: "leading-tight font-bold",
  description: "text-sm text-muted-foreground",
  actionButton: buttonVariants({
    variant: "outline",
    size: "sm",
    className: "shrink-0",
  }),
  cancelButton: buttonVariants({
    variant: "ghost",
    size: "sm",
    className: "shrink-0 text-muted-foreground",
  }),
  closeButton: buttonVariants({
    variant: "ghost",
    size: "icon-sm",
    // Sonner writes data-disabled="false", which our buttons take as disabled.
    className:
      "order-last shrink-0 text-muted-foreground data-[disabled=false]:pointer-events-auto! data-[disabled=false]:opacity-100!",
  }),
}

/** Put it in your app once, then call `toast` from the `sonner` package. */
function Toaster({
  className,
  style,
  icons,
  toastOptions,
  gap = 18,
  ...props
}: ToasterProps) {
  const classNames = { ...CLASS_NAMES, ...toastOptions?.classNames }
  for (const key of Object.keys(CLASS_NAMES) as (keyof typeof CLASS_NAMES)[])
    classNames[key] = cn(CLASS_NAMES[key], toastOptions?.classNames?.[key])

  return (
    <SonnerToaster
      className={cn("[font-family:inherit]!", className)}
      gap={gap}
      icons={{ ...ICONS, ...icons }}
      toastOptions={{ unstyled: true, ...toastOptions, classNames }}
      style={{ "--width": "24rem", ...style } as React.CSSProperties}
      {...props}
    />
  )
}

export { Toaster }

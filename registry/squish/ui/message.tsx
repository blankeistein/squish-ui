import * as React from "react"
import { cn } from "cn"

/** Messages in a row from one person. */
function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}
      {...props}
    />
  )
}

/** Use `align="end"` for the person who is reading. */
function Message({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-3 text-base data-[align=end]:flex-row-reverse",
        className
      )}
      {...props}
    />
  )
}

/** Leave it empty on earlier messages of a group, to keep them in line. */
function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(
        "flex w-12 shrink-0 items-center justify-center self-end has-data-[size=sm]:w-8",
        // Stays next to the bubble instead of the line below it.
        "group-has-data-[slot=message-footer]/message:mb-7 group-has-[[data-slot=message-footer]_button]/message:mb-10",
        className
      )}
      {...props}
    />
  )
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col items-start gap-1.5 wrap-break-word group-data-[align=end]/message:items-end",
        className
      )}
      {...props}
    />
  )
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn(
        "flex max-w-full min-w-0 items-center gap-2 px-4 text-sm font-bold text-muted-foreground group-has-data-[variant=ghost]/message:px-0",
        className
      )}
      {...props}
    />
  )
}

/** The time, whether it was read, or a few small buttons. */
function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn(
        "flex min-h-5.5 max-w-full min-w-0 items-center gap-1.5 px-4 text-sm font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0 has-[button]:min-h-8.5 has-[button]:px-1",
        className
      )}
      {...props}
    />
  )
}

export {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
}

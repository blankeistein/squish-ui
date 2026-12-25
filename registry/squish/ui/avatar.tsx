"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cn } from "cn"

function Avatar({
  className,
  size = "default",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "default" | "sm" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-12 shrink-0 rounded-full select-none data-[size=lg]:size-16 data-[size=sm]:size-8",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("size-full rounded-full object-cover", className)}
      {...props}
    />
  )
}

/** Shown until the image loads. Recolour it with a class such as `bg-pop`. */
function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-secondary text-base font-extrabold text-secondary-foreground group-data-[size=lg]/avatar:text-xl group-data-[size=sm]/avatar:text-xs",
        "[&_.lucide]:stroke-[2.75] [&>svg]:size-1/2",
        className
      )}
      {...props}
    />
  )
}

/** A status dot. Its ring matches the page; on a card, add `ring-card`. */
function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute -right-0.5 -bottom-0.5 z-10 inline-flex size-4 items-center justify-center rounded-full bg-success text-success-foreground ring-3 ring-background select-none [&>svg]:size-3 [&>svg]:stroke-[4]",
        "group-data-[size=sm]/avatar:size-2.5 group-data-[size=sm]/avatar:ring-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=lg]/avatar:right-0 group-data-[size=lg]/avatar:bottom-0 group-data-[size=lg]/avatar:size-5 group-data-[size=lg]/avatar:[&>svg]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

/** Overlaps its avatars. On a card, add `*:ring-card`. */
function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:ring-3 *:ring-background has-data-[size=sm]:*:ring-2",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-base font-extrabold text-secondary-foreground group-has-data-[size=lg]/avatar-group:size-16 group-has-data-[size=lg]/avatar-group:text-xl group-has-data-[size=sm]/avatar-group:size-8 group-has-data-[size=sm]/avatar-group:text-xs [&>svg]:size-1/2",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
}

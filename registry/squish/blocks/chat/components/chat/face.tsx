import { cn } from "cn"

import { Avatar, AvatarBadge, AvatarFallback } from "@/registry/squish/ui/avatar"

/** Your own app has photos here: put an AvatarImage before the AvatarFallback. */
export function Face({
  emoji,
  color,
  online,
  size,
}: {
  emoji: string
  color: string
  online?: boolean
  size?: "default" | "sm"
}) {
  return (
    <Avatar size={size} aria-hidden>
      <AvatarFallback className={cn("text-2xl! group-data-[size=sm]/avatar:text-base!", color)}>
        {emoji}
      </AvatarFallback>
      {online && <AvatarBadge className="ring-card" />}
    </Avatar>
  )
}

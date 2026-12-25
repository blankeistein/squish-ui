import { CheckIcon } from "lucide-react"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/registry/squish/ui/avatar"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Avatar size="lg">
        <AvatarImage src="/faces/frog.svg" alt="Finn, online" />
        <AvatarFallback>FI</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/faces/bear.svg" alt="Bruno, away" />
        <AvatarFallback>BR</AvatarFallback>
        <AvatarBadge className="bg-warning" />
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>AL</AvatarFallback>
        <AvatarBadge className="bg-pop text-pop-foreground">
          <CheckIcon />
        </AvatarBadge>
      </Avatar>
    </div>
  )
}

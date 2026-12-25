import { Avatar, AvatarFallback, AvatarImage } from "@/registry/squish/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/squish/ui/hover-card"

export default function Example() {
  return (
    <p>
      Photo by{" "}
      <HoverCard>
        <HoverCardTrigger href="#cleo">Cleo Marsh</HoverCardTrigger>
        <HoverCardContent>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="/faces/cat.svg" alt="" />
              <AvatarFallback>CM</AvatarFallback>
            </Avatar>
            <div className="leading-tight">
              <p className="text-lg font-extrabold">Cleo Marsh</p>
              <p className="text-sm text-muted-foreground">Joined in March</p>
            </div>
          </div>
          <p>Takes pictures of boats, bakeries and other people&apos;s dogs.</p>
          <p className="text-sm font-bold text-muted-foreground">
            212 photos, 1,840 followers
          </p>
        </HoverCardContent>
      </HoverCard>
    </p>
  )
}

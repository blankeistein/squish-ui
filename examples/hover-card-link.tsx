import { ClockIcon, UsersIcon } from "lucide-react"

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/squish/ui/hover-card"

export default function Example() {
  return (
    <p className="max-w-sm text-center text-pretty">
      Got three spotty bananas? Make{" "}
      <HoverCard>
        <HoverCardTrigger href="#banana-bread">banana bread</HoverCardTrigger>
        <HoverCardContent side="top" className="w-72 gap-0 overflow-hidden p-0">
          <div className="grid h-28 place-items-center bg-primary text-6xl">🍌</div>
          <div className="p-4.5">
            <p className="text-lg font-extrabold">Banana bread</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground [&_svg]:size-4 [&_svg]:stroke-[2.75]">
              <ClockIcon /> 60 min
              <UsersIcon className="ml-3" /> 8 slices
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      before they turn completely black.
    </p>
  )
}

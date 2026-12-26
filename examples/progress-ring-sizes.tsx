import { DumbbellIcon, FlameIcon, HeartIcon, StarIcon } from "lucide-react"

import { ProgressRing, ProgressRingContent } from "@/registry/squish/ui/progress-ring"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <ProgressRing value={80} aria-label="Stars" className="size-28">
        <ProgressRingContent className="text-primary-text">
          <StarIcon className="fill-current" />
        </ProgressRingContent>
      </ProgressRing>
      <ProgressRing value={55} variant="pop" aria-label="Exercise" className="size-24">
        <ProgressRingContent className="text-pop">
          <DumbbellIcon />
        </ProgressRingContent>
      </ProgressRing>
      <ProgressRing value={95} variant="success" aria-label="Health" className="size-20">
        <ProgressRingContent className="text-success">
          <HeartIcon className="size-7 fill-current" />
        </ProgressRingContent>
      </ProgressRing>
      <ProgressRing value={30} variant="warning" thickness={16} aria-label="Streak" className="size-14">
        <ProgressRingContent className="text-warning">
          <FlameIcon className="size-5 fill-current" />
        </ProgressRingContent>
      </ProgressRing>
    </div>
  )
}

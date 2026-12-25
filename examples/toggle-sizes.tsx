import { StarIcon } from "lucide-react"

import { Toggle } from "@/registry/squish/ui/toggle"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle size="sm" aria-label="Favourite, small">
        <StarIcon />
      </Toggle>
      <Toggle aria-label="Favourite">
        <StarIcon />
      </Toggle>
      <Toggle size="lg" aria-label="Favourite, large">
        <StarIcon />
      </Toggle>
    </div>
  )
}

import { StarIcon } from "lucide-react"

import { Toggle } from "@/registry/squish/ui/toggle"

export default function Example() {
  return (
    <Toggle aria-label="Favourite" defaultPressed>
      <StarIcon />
    </Toggle>
  )
}

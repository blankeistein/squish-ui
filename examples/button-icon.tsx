import { ArrowRightIcon, CoffeeIcon, HeartIcon, TrashIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-5">
      <Button>
        <CoffeeIcon /> Order
      </Button>
      <Button variant="secondary">
        Next <ArrowRightIcon />
      </Button>
      <Button size="icon" variant="pop" aria-label="Like">
        <HeartIcon />
      </Button>
      <Button size="icon-sm" variant="outline" aria-label="Delete">
        <TrashIcon />
      </Button>
    </div>
  )
}

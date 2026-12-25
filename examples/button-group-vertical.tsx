import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { ButtonGroup } from "@/registry/squish/ui/button-group"

export default function Example() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Map zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}

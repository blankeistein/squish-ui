import { MinusIcon, PlusIcon, Redo2Icon, Undo2Icon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/registry/squish/ui/button-group"

export default function Example() {
  return (
    <ButtonGroup aria-label="Editor" className="flex-wrap justify-center">
      <ButtonGroup aria-label="History">
        <Button variant="secondary" size="icon" aria-label="Undo">
          <Undo2Icon />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Redo">
          <Redo2Icon />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Zoom">
        <Button variant="secondary" size="icon" aria-label="Zoom out">
          <MinusIcon />
        </Button>
        <ButtonGroupText className="tabular-nums">100%</ButtonGroupText>
        <Button variant="secondary" size="icon" aria-label="Zoom in">
          <PlusIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  )
}

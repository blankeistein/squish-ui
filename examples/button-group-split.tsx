import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { ButtonGroup } from "@/registry/squish/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"

export default function Example() {
  return (
    <ButtonGroup aria-label="Publish">
      <Button>Publish</Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button size="icon" aria-label="More ways to publish" />}>
          <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Schedule for later</DropdownMenuItem>
          <DropdownMenuItem>Save as draft</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}

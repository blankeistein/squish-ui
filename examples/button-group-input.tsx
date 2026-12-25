import { SearchIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { ButtonGroup } from "@/registry/squish/ui/button-group"
import { Input } from "@/registry/squish/ui/input"

export default function Example() {
  return (
    <ButtonGroup aria-label="Search" className="w-full max-w-sm">
      <Input placeholder="Search plants" aria-label="Search plants" />
      <Button size="icon" aria-label="Search">
        <SearchIcon />
      </Button>
    </ButtonGroup>
  )
}

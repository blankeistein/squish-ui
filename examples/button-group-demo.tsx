import { ArchiveIcon, FlagIcon, ReplyIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { ButtonGroup } from "@/registry/squish/ui/button-group"

export default function Example() {
  return (
    <ButtonGroup aria-label="Message">
      <Button variant="outline" className="px-5">
        <ReplyIcon />
        Reply
      </Button>
      <Button variant="outline" size="icon" aria-label="Archive">
        <ArchiveIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Flag">
        <FlagIcon />
      </Button>
    </ButtonGroup>
  )
}

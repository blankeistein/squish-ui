import { ShareIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/squish/ui/tooltip"

export default function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button size="icon" variant="outline" aria-label="Share" />}>
        <ShareIcon />
      </TooltipTrigger>
      <TooltipContent>Share</TooltipContent>
    </Tooltip>
  )
}

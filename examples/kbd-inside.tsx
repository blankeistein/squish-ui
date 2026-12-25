import { BoldIcon, CornerDownLeftIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { Kbd, KbdGroup } from "@/registry/squish/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/squish/ui/tooltip"

export default function Example() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-4">
        <Button className="pr-5">
          Send
          <Kbd>
            <CornerDownLeftIcon />
          </Kbd>
        </Button>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Bold" />}>
            <BoldIcon />
          </TooltipTrigger>
          <TooltipContent>
            Bold
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>B</Kbd>
            </KbdGroup>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}

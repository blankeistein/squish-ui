import { Button } from "@/registry/squish/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/squish/ui/tooltip"

const sides = ["top", "right", "bottom", "left"] as const

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-5">
      {sides.map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button size="sm" variant="secondary" />}>
            {side}
          </TooltipTrigger>
          <TooltipContent side={side}>On the {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

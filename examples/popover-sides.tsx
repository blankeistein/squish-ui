import { Button } from "@/registry/squish/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/squish/ui/popover"

const sides = ["top", "right", "bottom", "left"] as const

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-5">
      {sides.map((side) => (
        <Popover key={side}>
          <PopoverTrigger render={<Button size="sm" variant="secondary" />}>
            {side}
          </PopoverTrigger>
          <PopoverContent side={side} className="w-auto">
            <PopoverTitle>On the {side}</PopoverTitle>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}

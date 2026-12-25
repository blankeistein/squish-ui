import { Button } from "@/registry/squish/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/squish/ui/sheet"

const sides = ["top", "right", "bottom", "left"] as const

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-5">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button size="sm" variant="secondary" />}>
            {side}
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>From the {side}</SheetTitle>
              <SheetDescription>Press Escape or click outside to close.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}

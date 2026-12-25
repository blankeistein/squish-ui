import { Button } from "@/registry/squish/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/squish/ui/sheet"

const items = [
  "Oat milk",
  "Sourdough",
  "Cherry tomatoes",
  "Feta",
  "Basil",
  "Olive oil",
  "Lemons",
  "Pasta",
  "Dark chocolate",
  "Coffee beans",
  "Blueberries",
  "Yoghurt",
  "Honey",
  "Eggs",
  "Sparkling water",
  "Pistachios",
]

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="pop" />}>Open basket</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your basket</SheetTitle>
        </SheetHeader>
        <ul className="-mx-6 min-h-0 flex-1 divide-y-2 divide-border overflow-y-auto border-y-2 border-border px-6">
          {items.map((item) => (
            <li key={item} className="py-3 font-bold">
              {item}
            </li>
          ))}
        </ul>
        <SheetFooter>
          <SheetClose render={<Button />}>Pay $48.20</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

import { Button } from "@/registry/squish/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/squish/ui/drawer"

const stops = [
  "Old Harbour",
  "Fish Market",
  "Lighthouse",
  "Botanical Garden",
  "Clock Tower",
  "Lemon Street",
  "City Library",
  "Rooftop Cinema",
  "Tram Museum",
  "Night Market",
  "Sunset Pier",
  "Hot Springs",
]

export default function Example() {
  return (
    <Drawer snapPoints={["22rem", 1]}>
      <DrawerTrigger render={<Button variant="pop" />}>Show stops</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>12 stops nearby</DrawerTitle>
          <DrawerDescription>Drag up to see more of the list.</DrawerDescription>
        </DrawerHeader>
        <ul className="divide-y-2 divide-border">
          {stops.map((stop) => (
            <li key={stop} className="py-3.5 font-bold">
              {stop}
            </li>
          ))}
        </ul>
      </DrawerContent>
    </Drawer>
  )
}

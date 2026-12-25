import { BikeIcon, MapIcon, MountainIcon, TentIcon } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/squish/ui/navigation-menu"

const trips = [
  { name: "Mountains", text: "Huts, ridges and thin air", icon: MountainIcon },
  { name: "Cycling", text: "Flat routes along the water", icon: BikeIcon },
  { name: "Camping", text: "Tents that are already up", icon: TentIcon },
  { name: "City walks", text: "A map and a good lunch", icon: MapIcon },
]
const help = ["Change a booking", "What to pack", "Travelling with kids"]

export default function Example() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Trips</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid sm:w-136 sm:grid-cols-2">
              {trips.map((trip) => (
                <li key={trip.name}>
                  <NavigationMenuLink href="#trips">
                    <span className="grid size-12 shrink-0 place-items-center rounded-[calc(var(--radius)*0.7)] bg-secondary text-secondary-foreground">
                      <trip.icon className="size-6" />
                    </span>
                    <span className="grid leading-snug">
                      <span className="font-bold">{trip.name}</span>
                      <span className="text-sm text-muted-foreground">{trip.text}</span>
                    </span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Help</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-60">
              {help.map((page) => (
                <li key={page}>
                  <NavigationMenuLink href="#help">{page}</NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#prices" className={navigationMenuTriggerStyle()}>
            Prices
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

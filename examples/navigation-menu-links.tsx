import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/registry/squish/ui/navigation-menu"

const pages = ["Today", "Recipes", "Friends"]

export default function Example() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {pages.map((page) => (
          <NavigationMenuItem key={page}>
            <NavigationMenuLink
              href={`#${page.toLowerCase()}`}
              active={page === "Recipes"}
              className={navigationMenuTriggerStyle()}
            >
              {page}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

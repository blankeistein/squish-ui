import { BellIcon, ChevronRightIcon, ShieldCheckIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/squish/ui/item"

export default function Example() {
  return (
    <ItemGroup className="max-w-md">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <BellIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Reminders</ItemTitle>
          <ItemDescription>Weekdays at 8:00</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="secondary">Change</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" render={<a href="#privacy" />}>
        <ItemMedia variant="icon">
          <ShieldCheckIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Privacy</ItemTitle>
          <ItemDescription>Only friends see your trips</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon />
        </ItemActions>
      </Item>
    </ItemGroup>
  )
}

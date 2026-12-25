import { FilmIcon, XIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemMedia,
  ItemTitle,
} from "@/registry/squish/ui/item"
import { Progress } from "@/registry/squish/ui/progress"

export default function Example() {
  return (
    <Item variant="outline" className="max-w-md">
      <ItemMedia variant="icon">
        <FilmIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>holiday.mp4</ItemTitle>
        <ItemDescription>68 of 104 MB</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="icon-sm" variant="ghost" aria-label="Stop upload">
          <XIcon />
        </Button>
      </ItemActions>
      <ItemFooter>
        <Progress value={65} aria-label="Upload" className="w-full" />
      </ItemFooter>
    </Item>
  )
}

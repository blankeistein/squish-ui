import { Button } from "@/registry/squish/ui/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/squish/ui/popover"

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>What is a streak?</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Days in a row</PopoverTitle>
          <PopoverDescription>
            Open the app every day and the number goes up. Miss one and it starts
            again.
          </PopoverDescription>
        </PopoverHeader>
        <PopoverClose render={<Button size="sm" variant="pop" className="mb-1 self-end" />}>
          Got it
        </PopoverClose>
      </PopoverContent>
    </Popover>
  )
}

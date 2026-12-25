"use client"

import * as React from "react"
import { BookOpenIcon, HouseIcon, MoonIcon, SearchIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/squish/ui/command"
import { Kbd, KbdGroup } from "@/registry/squish/ui/kbd"

export default function Example() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <Button variant="outline" className="px-4" onClick={() => setOpen(true)}>
        <SearchIcon />
        Search
        <KbdGroup className="ml-6">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command label="Command menu">
          <CommandInput placeholder="Go to a page" />
          <CommandList>
            <CommandEmpty>No such page</CommandEmpty>
            <CommandGroup heading="Pages">
              <CommandItem onSelect={() => setOpen(false)}>
                <HouseIcon />
                Home
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                <BookOpenIcon />
                Recipes
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Looks">
              <CommandItem keywords={["theme"]} onSelect={() => setOpen(false)}>
                <MoonIcon />
                Dark mode
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

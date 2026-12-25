"use client"

import * as React from "react"

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/squish/ui/command"

const moods = ["Calm", "Cheerful", "Curious", "Sleepy"]

export default function Example() {
  const [mood, setMood] = React.useState("Cheerful")

  return (
    <Command label="Mood" className="max-w-64">
      <CommandInput placeholder="Find a mood" />
      <CommandList>
        <CommandEmpty>Never felt that</CommandEmpty>
        {moods.map((name) => (
          <CommandItem
            key={name}
            value={name}
            data-checked={name === mood}
            onSelect={() => setMood(name)}
          >
            {name}
          </CommandItem>
        ))}
      </CommandList>
    </Command>
  )
}

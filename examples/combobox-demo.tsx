"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/squish/ui/combobox"

const cities = ["Berlin", "Jakarta", "Kyoto", "Lisbon", "Lima", "Nairobi", "Oslo", "Seoul"]

export default function Example() {
  return (
    <Combobox items={cities}>
      <ComboboxInput placeholder="Find a city" aria-label="City" className="max-w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No city by that name</ComboboxEmpty>
        <ComboboxList>
          {(city: string) => (
            <ComboboxItem key={city} value={city}>
              {city}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

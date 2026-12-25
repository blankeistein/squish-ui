"use client"

import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/registry/squish/ui/combobox"

const animals = [
  { label: "On land", items: ["Fox", "Hedgehog", "Rabbit"] },
  { label: "In the water", items: ["Dolphin", "Otter", "Seal"] },
  { label: "In the air", items: ["Owl", "Puffin", "Swallow"] },
]

export default function Example() {
  return (
    <Combobox items={animals}>
      <ComboboxInput
        showClear
        placeholder="Pick your animal"
        aria-label="Animal"
        className="max-w-64"
      />
      <ComboboxContent>
        <ComboboxEmpty>No such animal here</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof animals)[number]) => (
            <ComboboxGroup key={group.label} items={group.items}>
              <ComboboxLabel>{group.label}</ComboboxLabel>
              <ComboboxCollection>
                {(animal: string) => (
                  <ComboboxItem key={animal} value={animal}>
                    {animal}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

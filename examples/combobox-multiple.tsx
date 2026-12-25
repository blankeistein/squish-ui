"use client"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/registry/squish/ui/combobox"

const toppings = ["Basil", "Capers", "Corn", "Mushrooms", "Olives", "Peppers", "Pineapple", "Rocket"]

export default function Example() {
  return (
    <Combobox items={toppings} multiple defaultValue={["Basil", "Olives"]}>
      <ComboboxChips className="max-w-sm">
        <ComboboxValue>
          {(chosen: string[]) => (
            <>
              {chosen.map((topping) => (
                <ComboboxChip key={topping}>{topping}</ComboboxChip>
              ))}
              <ComboboxChipsInput
                aria-label="Toppings"
                placeholder={chosen.length ? "" : "Add toppings"}
              />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>We do not have that one</ComboboxEmpty>
        <ComboboxList>
          {(topping: string) => (
            <ComboboxItem key={topping} value={topping}>
              {topping}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

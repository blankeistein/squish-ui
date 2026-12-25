"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/squish/ui/combobox"

const sizes = ["Small", "Medium", "Large"]

export default function Example() {
  return (
    <div className="grid w-full max-w-64 gap-4">
      <Combobox items={sizes}>
        <ComboboxInput placeholder="Required" aria-label="Invalid" aria-invalid />
        <ComboboxContent>
          <ComboboxList>
            {(size: string) => (
              <ComboboxItem key={size} value={size}>
                {size}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Combobox items={sizes} disabled>
        <ComboboxInput placeholder="Disabled" aria-label="Disabled" disabled />
      </Combobox>
    </div>
  )
}

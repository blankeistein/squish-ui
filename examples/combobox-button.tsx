"use client"

import { Button } from "@/registry/squish/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/registry/squish/ui/combobox"

const languages = [
  { value: "id", label: "Bahasa Indonesia" },
  { value: "de", label: "Deutsch" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "pt", label: "Português" },
]

export default function Example() {
  return (
    <Combobox items={languages} defaultValue={languages[2]}>
      <ComboboxTrigger
        render={<Button variant="outline" className="w-64 justify-between px-4" />}
      >
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput
          showTrigger={false}
          placeholder="Search languages"
          aria-label="Search languages"
        />
        <ComboboxEmpty>Not translated yet</ComboboxEmpty>
        <ComboboxList>
          {(language: (typeof languages)[number]) => (
            <ComboboxItem key={language.value} value={language}>
              {language.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

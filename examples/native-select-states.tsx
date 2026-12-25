import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/squish/ui/native-select"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <NativeSelect size="sm" aria-label="Sort by">
        <NativeSelectOption>Newest</NativeSelectOption>
        <NativeSelectOption>Oldest</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-invalid aria-label="Pick-up time" defaultValue="">
        <NativeSelectOption value="">Pick a time</NativeSelectOption>
        <NativeSelectOption>10:00</NativeSelectOption>
        <NativeSelectOption>11:00</NativeSelectOption>
      </NativeSelect>
      <NativeSelect disabled aria-label="Table">
        <NativeSelectOption>Table 4</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}

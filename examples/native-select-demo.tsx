import { Field, FieldLabel } from "@/registry/squish/ui/field"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/squish/ui/native-select"

const countries = ["Belgium", "Brazil", "Indonesia", "Japan", "Kenya", "Norway"]

export default function Example() {
  return (
    <Field className="max-w-64">
      <FieldLabel htmlFor="country">Country</FieldLabel>
      <NativeSelect id="country" defaultValue="" className="w-full">
        <NativeSelectOption value="">Choose one</NativeSelectOption>
        {countries.map((country) => (
          <NativeSelectOption key={country} value={country}>
            {country}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Field>
  )
}

import { DatePicker } from "@/registry/squish/ui/date-picker"
import { Field, FieldLabel } from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <Field className="w-72">
      <FieldLabel htmlFor="stay">Your stay</FieldLabel>
      <DatePicker
        id="stay"
        mode="range"
        title="Your stay"
        defaultValue={{ from: new Date(2027, 6, 7), to: new Date(2027, 6, 13) }}
      />
    </Field>
  )
}

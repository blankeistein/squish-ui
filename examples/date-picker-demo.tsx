import { DatePicker } from "@/registry/squish/ui/date-picker"
import { Field, FieldLabel } from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="party">Party on</FieldLabel>
      <DatePicker id="party" />
    </Field>
  )
}

import { DatePicker } from "@/registry/squish/ui/date-picker"
import { Field, FieldLabel } from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="birthday">Birthday</FieldLabel>
      <DatePicker
        id="birthday"
        title="When were you born?"
        placeholder="Pick your birthday"
        calendarProps={{
          captionLayout: "dropdown",
          defaultMonth: new Date(1998, 3),
          startMonth: new Date(1940, 0),
          endMonth: new Date(2020, 11),
        }}
      />
    </Field>
  )
}

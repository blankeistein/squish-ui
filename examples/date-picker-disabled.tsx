import { DatePicker } from "@/registry/squish/ui/date-picker"
import { Field, FieldLabel } from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="pickup">Pick up on</FieldLabel>
      <DatePicker
        id="pickup"
        title="Pick up on"
        calendarProps={{
          defaultMonth: new Date(2027, 8),
          disabled: { dayOfWeek: [0, 6] },
          footer: "Closed on weekends",
        }}
      />
    </Field>
  )
}

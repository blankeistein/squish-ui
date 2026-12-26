import { Field, FieldDescription, FieldLabel } from "@/registry/squish/ui/field"
import { TimePicker } from "@/registry/squish/ui/time-picker"

export default function Example() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="reminder">Remind me at</FieldLabel>
      <TimePicker id="reminder" defaultValue="19:30" title="Remind me at" />
      <FieldDescription>We nudge you once a day.</FieldDescription>
    </Field>
  )
}

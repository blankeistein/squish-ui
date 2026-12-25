import { Checkbox } from "@/registry/squish/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <Checkbox id="weekly" defaultChecked />
      <FieldContent>
        <FieldLabel htmlFor="weekly">Weekly summary</FieldLabel>
        <FieldDescription>One email every Monday, nothing else.</FieldDescription>
      </FieldContent>
    </Field>
  )
}

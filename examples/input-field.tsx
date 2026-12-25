import { Field, FieldDescription, FieldLabel } from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"

export default function Example() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="nickname">Nickname</FieldLabel>
      <Input id="nickname" placeholder="ada" aria-describedby="nickname-help" autoComplete="off" />
      <FieldDescription id="nickname-help">Friends see this one.</FieldDescription>
    </Field>
  )
}

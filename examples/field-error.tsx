import { Field, FieldError, FieldLabel } from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"

export default function Example() {
  return (
    <Field data-invalid="true" className="max-w-sm">
      <FieldLabel htmlFor="field-email">Email</FieldLabel>
      <Input
        id="field-email"
        type="email"
        defaultValue="ada@example"
        aria-invalid
        aria-describedby="field-email-error"
        autoComplete="off"
      />
      <FieldError id="field-email-error">Add the ending, such as .com</FieldError>
    </Field>
  )
}

import { Checkbox } from "@/registry/squish/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <FieldGroup className="max-w-sm gap-4">
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox defaultChecked />
          <FieldContent>
            <FieldTitle>Gift wrap</FieldTitle>
            <FieldDescription>Recycled paper and a ribbon, $3</FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox />
          <FieldContent>
            <FieldTitle>Handwritten card</FieldTitle>
            <FieldDescription>Up to 200 characters, $2</FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}

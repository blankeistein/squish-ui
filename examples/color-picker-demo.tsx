import { ColorPicker } from "@/registry/squish/ui/color-picker"
import { Field, FieldLabel } from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="wall">Bedroom wall</FieldLabel>
      <ColorPicker id="wall" defaultValue="#1fbf8f" />
    </Field>
  )
}

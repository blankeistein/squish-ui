import { ColorPicker } from "@/registry/squish/ui/color-picker"
import { Field, FieldLabel } from "@/registry/squish/ui/field"

const COLOURS = [
  { value: "#fff3b0", label: "Lemon" },
  { value: "#ffc9de", label: "Candy" },
  { value: "#c9e4ff", label: "Sky" },
  { value: "#c8f2d4", label: "Pear" },
  { value: "#dccfff", label: "Lilac" },
  { value: "#ffd9b8", label: "Peach" },
]

export default function Example() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="note">Sticky note</FieldLabel>
      <ColorPicker id="note" title="Sticky note" presets={COLOURS} />
    </Field>
  )
}

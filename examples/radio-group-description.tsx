import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/registry/squish/ui/field"
import { RadioGroup, RadioGroupItem } from "@/registry/squish/ui/radio-group"

export default function Example() {
  return (
    <RadioGroup defaultValue="calm" aria-label="Pace" className="max-w-sm">
      <Field orientation="horizontal">
        <RadioGroupItem value="calm" id="calm" />
        <FieldContent>
          <FieldLabel htmlFor="calm">Calm</FieldLabel>
          <FieldDescription>Five minutes a day</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="keen" id="keen" />
        <FieldContent>
          <FieldLabel htmlFor="keen">Keen</FieldLabel>
          <FieldDescription>Twenty minutes a day</FieldDescription>
        </FieldContent>
      </Field>
    </RadioGroup>
  )
}

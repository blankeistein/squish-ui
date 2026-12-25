import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/registry/squish/ui/field"
import { Switch } from "@/registry/squish/ui/switch"

export default function Example() {
  return (
    <FieldGroup className="max-w-sm">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="sounds">Sounds</FieldLabel>
          <FieldDescription>A soft click when you press a key.</FieldDescription>
        </FieldContent>
        <Switch id="sounds" defaultChecked />
      </Field>
      <FieldSeparator />
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="vibration">Vibration</FieldLabel>
          <FieldDescription>Only on phones.</FieldDescription>
        </FieldContent>
        <Switch id="vibration" />
      </Field>
    </FieldGroup>
  )
}

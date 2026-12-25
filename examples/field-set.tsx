import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"

export default function Example() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Delivery address</FieldLegend>
      <FieldDescription>We only use it for this order.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="street">Street</FieldLabel>
          <Input id="street" placeholder="12 Maple Lane" autoComplete="off" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="city">City</FieldLabel>
            <Input id="city" placeholder="Lisbon" autoComplete="off" />
          </Field>
          <Field>
            <FieldLabel htmlFor="postcode">Postcode</FieldLabel>
            <Input id="postcode" placeholder="1200-001" autoComplete="off" />
          </Field>
        </div>
      </FieldGroup>
    </FieldSet>
  )
}

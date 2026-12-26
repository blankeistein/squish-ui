import { Label } from "@/registry/squish/ui/label"
import { NumberField } from "@/registry/squish/ui/number-field"

export default function Example() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Label htmlFor="cookies">How many cookies?</Label>
      <NumberField id="cookies" defaultValue={3} min={1} max={24} />
    </div>
  )
}

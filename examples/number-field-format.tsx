import { Label } from "@/registry/squish/ui/label"
import { NumberField } from "@/registry/squish/ui/number-field"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <div className="flex flex-col gap-3">
        <Label htmlFor="tip">Tip</Label>
        <NumberField
          id="tip"
          className="w-54"
          defaultValue={2.5}
          min={0}
          step={0.5}
          locale="en-US"
          format={{ style: "currency", currency: "USD" }}
        />
      </div>
      <div className="flex flex-col gap-3">
        <Label htmlFor="sugar">Sugar</Label>
        <NumberField
          id="sugar"
          className="w-54"
          defaultValue={150}
          min={0}
          step={25}
          locale="en-US"
          format={{ style: "unit", unit: "gram" }}
        />
      </div>
    </div>
  )
}

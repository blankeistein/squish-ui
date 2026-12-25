import { Checkbox } from "@/registry/squish/ui/checkbox"
import { Label } from "@/registry/squish/ui/label"

export default function Example() {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-5">
      <Label>
        <Checkbox indeterminate /> Some toppings
      </Label>
      <Label>
        <Checkbox aria-invalid /> Accept the terms
      </Label>
      <Label className="opacity-50">
        <Checkbox disabled className="opacity-100!" /> Sold out
      </Label>
    </div>
  )
}

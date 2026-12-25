import { Label } from "@/registry/squish/ui/label"
import { RadioGroup, RadioGroupItem } from "@/registry/squish/ui/radio-group"

export default function Example() {
  return (
    <RadioGroup defaultValue="friends" aria-label="Who can see this" className="w-fit">
      <Label>
        <RadioGroupItem value="everyone" /> Everyone
      </Label>
      <Label>
        <RadioGroupItem value="friends" /> Friends
      </Label>
      <Label>
        <RadioGroupItem value="me" /> Only me
      </Label>
    </RadioGroup>
  )
}

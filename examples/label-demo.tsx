import { Input } from "@/registry/squish/ui/input"
import { Label } from "@/registry/squish/ui/label"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="pet">Name of your pet</Label>
      <Input id="pet" placeholder="Biscuit" autoComplete="off" />
    </div>
  )
}

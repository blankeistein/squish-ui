import { Input } from "@/registry/squish/ui/input"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Input defaultValue="Not a date" aria-invalid aria-label="Invalid" />
      <Input placeholder="Locked" disabled aria-label="Disabled" />
      <Input type="file" aria-label="Photo" />
    </div>
  )
}

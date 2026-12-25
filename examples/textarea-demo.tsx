import { Textarea } from "@/registry/squish/ui/textarea"

export default function Example() {
  return (
    <Textarea
      placeholder="How was your day?"
      aria-label="Journal entry"
      className="max-w-sm"
    />
  )
}

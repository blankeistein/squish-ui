import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-5">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>
  )
}

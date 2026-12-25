import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-5">
      <Button>Default</Button>
      <Button variant="pop">Pop</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  )
}

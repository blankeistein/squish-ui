import { Kbd, KbdGroup } from "@/registry/squish/ui/kbd"

export default function Example() {
  return (
    <div className="grid gap-4">
      <p className="flex items-center justify-between gap-8">
        Search
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </p>
      <p className="flex items-center justify-between gap-8">
        Close
        <Kbd>Esc</Kbd>
      </p>
    </div>
  )
}

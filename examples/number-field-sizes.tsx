import { NumberField } from "@/registry/squish/ui/number-field"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <NumberField size="sm" variant="outline" defaultValue={1} min={1} aria-label="Muffins" />
      <NumberField variant="secondary" defaultValue={2} min={1} aria-label="Pies" />
      <NumberField size="lg" variant="pop" defaultValue={3} min={1} aria-label="Cakes" />
      <NumberField disabled defaultValue={4} aria-label="Sold out buns" />
    </div>
  )
}

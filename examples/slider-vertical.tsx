import { Slider } from "@/registry/squish/ui/slider"

export default function Example() {
  return (
    <div className="flex h-48 gap-6">
      <Slider orientation="vertical" defaultValue={70} aria-label="Bass" />
      <Slider orientation="vertical" defaultValue={45} aria-label="Middle" />
      <Slider orientation="vertical" defaultValue={60} aria-label="Treble" disabled />
    </div>
  )
}

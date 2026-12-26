import { Rating } from "@/registry/squish/ui/rating"

export default function Example() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Rating icon="heart" size="sm" defaultValue={2} max={3} aria-label="Small hearts" />
      <Rating icon="heart" defaultValue={3} aria-label="Hearts" />
      <Rating icon="heart" size="lg" defaultValue={2} max={3} aria-label="Large hearts" />
      <Rating disabled defaultValue={3} aria-label="Closed for voting" />
    </div>
  )
}

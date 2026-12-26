import { Rating } from "@/registry/squish/ui/rating"

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Rating readOnly size="sm" value={4.3} aria-label="Average rating" />
      <span className="font-bold">
        4.3 <span className="font-medium text-muted-foreground">(128 reviews)</span>
      </span>
    </div>
  )
}

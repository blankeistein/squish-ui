import { Card, CardContent } from "@/registry/squish/ui/card"
import { Skeleton } from "@/registry/squish/ui/skeleton"

export default function Example() {
  return (
    <Card className="w-full max-w-xs" aria-busy="true" aria-label="Loading recipe">
      <CardContent className="grid gap-4">
        <Skeleton className="h-36" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardContent>
    </Card>
  )
}

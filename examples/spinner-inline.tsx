import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import { Spinner } from "@/registry/squish/ui/spinner"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-5">
      <Button disabled>
        <Spinner /> Sending
      </Button>
      <Badge variant="secondary">
        <Spinner /> Syncing
      </Badge>
      <Spinner className="size-4" />
      <Spinner className="text-pop" />
    </div>
  )
}

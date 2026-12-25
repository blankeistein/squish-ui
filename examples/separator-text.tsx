import { Button } from "@/registry/squish/ui/button"
import { Separator } from "@/registry/squish/ui/separator"

export default function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Button>Create account</Button>
      <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
        <Separator className="flex-1" />
        or
        <Separator className="flex-1" />
      </div>
      <Button variant="outline">I have one already</Button>
    </div>
  )
}

import { Skeleton } from "@/registry/squish/ui/skeleton"

export default function Example() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid flex-1 gap-2.5">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4" />
      </div>
    </div>
  )
}

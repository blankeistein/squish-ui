import { Separator } from "@/registry/squish/ui/separator"

export default function Example() {
  return (
    <div className="w-full max-w-sm">
      <h3 className="text-lg font-extrabold">Banana bread</h3>
      <p className="text-muted-foreground">Soft, sweet and hard to get wrong.</p>
      <Separator className="my-4" />
      <div className="flex h-6 items-center gap-4 font-bold">
        <span>60 min</span>
        <Separator orientation="vertical" />
        <span>8 slices</span>
        <Separator orientation="vertical" />
        <span>Easy</span>
      </div>
    </div>
  )
}

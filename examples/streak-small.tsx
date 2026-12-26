import { StreakFlame } from "@/registry/squish/ui/streak"

export default function Example() {
  return (
    <div className="flex gap-8 text-xl font-black">
      <span className="flex items-center gap-2.5">
        <StreakFlame className="h-9" />
        12 <span className="sr-only">days in a row</span>
      </span>
      <span className="flex items-center gap-2.5 text-muted-foreground">
        <StreakFlame lit={false} className="h-9" />
        0 <span className="sr-only">days in a row</span>
      </span>
    </div>
  )
}

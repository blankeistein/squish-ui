import { ArrowDownIcon, ArrowUpIcon, EqualIcon } from "lucide-react"

import { Badge } from "@/registry/squish/ui/badge"

/** How a number changed since the period before. */
export function Delta({ now, before, label }: { now: number; before: number; label: string }) {
  const percent = Math.round((now / before - 1) * 100)
  const Icon = percent > 0 ? ArrowUpIcon : percent < 0 ? ArrowDownIcon : EqualIcon

  return (
    <Badge
      variant={percent > 0 ? "success" : percent < 0 ? "destructive" : "secondary"}
      title={`Compared with the ${label} before`}
    >
      <Icon aria-hidden />
      <span className="sr-only">
        {percent > 0 ? "Up" : percent < 0 ? "Down" : "The same,"}
      </span>
      {Math.abs(percent)}%
      <span className="sr-only">compared with the {label} before</span>
    </Badge>
  )
}

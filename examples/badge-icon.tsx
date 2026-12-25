import { CheckIcon, ClockIcon, HeartIcon } from "lucide-react"

import { Badge } from "@/registry/squish/ui/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      <Badge variant="outline">
        <HeartIcon /> 24
      </Badge>
      <Badge variant="success">
        <CheckIcon /> Verified
      </Badge>
      <Badge variant="secondary">
        <ClockIcon /> 5 min
      </Badge>
    </div>
  )
}

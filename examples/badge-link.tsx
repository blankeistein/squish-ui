import { Badge } from "@/registry/squish/ui/badge"

export default function Example() {
  return (
    <Badge variant="link" render={<a href="#link" />}>
      See the changes
    </Badge>
  )
}

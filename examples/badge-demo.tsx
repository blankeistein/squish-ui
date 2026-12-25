import { Badge } from "@/registry/squish/ui/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      <Badge>New</Badge>
      <Badge variant="pop">Beta</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="warning">Low stock</Badge>
      <Badge variant="destructive">Overdue</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">Archived</Badge>
    </div>
  )
}

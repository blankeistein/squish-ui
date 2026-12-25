import { ImageIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/squish/ui/empty"

export default function Example() {
  return (
    <Empty className="max-w-lg">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ImageIcon />
        </EmptyMedia>
        <EmptyTitle>No photos yet</EmptyTitle>
        <EmptyDescription>
          Add your first one and it shows up here for everyone.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Add photos</Button>
        <Button variant="outline">Import album</Button>
      </EmptyContent>
    </Empty>
  )
}

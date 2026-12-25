import { Avatar, AvatarFallback, AvatarImage } from "@/registry/squish/ui/avatar"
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
    <Empty className="max-w-lg border-none">
      <EmptyHeader>
        <EmptyMedia>
          <Avatar size="lg">
            <AvatarImage src="/faces/cat.svg" alt="" />
            <AvatarFallback />
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>Nothing matches “purple mug”</EmptyTitle>
        <EmptyDescription>Check the spelling, or try a shorter word.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="secondary">
          Clear search
        </Button>
      </EmptyContent>
    </Empty>
  )
}

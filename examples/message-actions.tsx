import { CopyIcon, RefreshCwIcon, ThumbsUpIcon } from "lucide-react"

import { Bubble, BubbleContent } from "@/registry/squish/ui/bubble"
import { Button } from "@/registry/squish/ui/button"
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/registry/squish/ui/message"

const actions = [
  { label: "Copy", icon: CopyIcon },
  { label: "Good answer", icon: ThumbsUpIcon },
  { label: "Try again", icon: RefreshCwIcon },
]

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>How long do I boil an egg?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Bubble variant="ghost">
            <BubbleContent>
              Six minutes for a soft yolk, ten for a hard one. Start counting when the
              water boils, and cool the egg in cold water right after.
            </BubbleContent>
          </Bubble>
          <MessageFooter className="-ml-2.5">
            {actions.map(({ label, icon: Icon }) => (
              <Button key={label} size="icon-sm" variant="ghost" aria-label={label}>
                <Icon />
              </Button>
            ))}
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>
  )
}

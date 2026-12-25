import { Avatar, AvatarFallback, AvatarImage } from "@/registry/squish/ui/avatar"
import { Bubble, BubbleContent, BubbleReactions } from "@/registry/squish/ui/bubble"
import { Marker, MarkerContent } from "@/registry/squish/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/registry/squish/ui/message"
import { Spinner } from "@/registry/squish/ui/spinner"

function Bruno() {
  return (
    <MessageAvatar>
      <Avatar>
        <AvatarImage src="/faces/bear.svg" alt="" />
        <AvatarFallback>BR</AvatarFallback>
      </Avatar>
    </MessageAvatar>
  )
}

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Message>
        <Bruno />
        <MessageContent>
          <MessageHeader>Bruno</MessageHeader>
          <Bubble variant="outline">
            <BubbleContent>I found a honey shop two streets from yours</BubbleContent>
            <BubbleReactions>🍯 1</BubbleReactions>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Of course you did. Are they open on Sunday?</BubbleContent>
          </Bubble>
          <MessageFooter>Read 9:41</MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <Bruno />
        <MessageContent>
          <Bubble variant="outline">
            <BubbleContent>
              <Spinner aria-label="Bruno is typing" className="text-muted-foreground" />
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  )
}

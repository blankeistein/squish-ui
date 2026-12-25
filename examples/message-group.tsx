import { Avatar, AvatarFallback, AvatarImage } from "@/registry/squish/ui/avatar"
import { Bubble, BubbleContent } from "@/registry/squish/ui/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
} from "@/registry/squish/ui/message"

const lines = ["Hi!", "The frogs are back in the pond", "Nine of them, I counted"]

export default function Example() {
  return (
    <MessageGroup className="max-w-md">
      {lines.map((line, i) => (
        <Message key={line}>
          <MessageAvatar>
            {i === lines.length - 1 && (
              <Avatar>
                <AvatarImage src="/faces/frog.svg" alt="Finn" />
                <AvatarFallback>FI</AvatarFallback>
              </Avatar>
            )}
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="secondary">
              <BubbleContent>{line}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      ))}
    </MessageGroup>
  )
}

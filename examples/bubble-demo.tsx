import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/registry/squish/ui/bubble"

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <BubbleGroup>
        <Bubble variant="outline">
          <BubbleContent>The kayak is booked for Saturday</BubbleContent>
        </Bubble>
        <Bubble variant="outline">
          <BubbleContent>Bring dry socks, you will need them</BubbleContent>
          <BubbleReactions>😂 2</BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble align="end">
        <BubbleContent>Packing three pairs</BubbleContent>
      </Bubble>
    </div>
  )
}

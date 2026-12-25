"use client"

import * as React from "react"

import { Bubble, BubbleContent } from "@/registry/squish/ui/bubble"
import { Button } from "@/registry/squish/ui/button"
import { Message, MessageContent } from "@/registry/squish/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/squish/ui/message-scroller"

const turns = [
  {
    question: "How do I keep basil alive?",
    answer:
      "Put it where it gets six hours of sun. Water the soil and not the leaves, and only when the top feels dry. Pick from the top, just above a pair of leaves, so it grows wider and not taller. Move it inside when the nights get colder than ten degrees.",
  },
  {
    question: "And mint?",
    answer:
      "Mint is harder to stop than to grow. Keep it in its own pot, because its roots take over a whole bed. It likes shade and wet soil. Cut it back to a few centimetres when it looks tired, and two weeks later you have a new plant.",
  },
  {
    question: "Can I grow lemons too?",
    answer:
      "You can, in a pot that you can carry. A lemon tree spends the summer outside in full sun and the winter in a cool, bright room. Give it a lot of water at once, then let it dry a little. The first fruit takes about three years, so buy a tree that already has some.",
  },
]

export default function Example() {
  const [count, setCount] = React.useState(1)
  const [words, setWords] = React.useState(Infinity)
  const total = turns[count - 1].answer.split(" ").length
  const busy = words < total

  React.useEffect(() => {
    if (!busy) return
    const timer = window.setTimeout(() => setWords(words + 1), 60)
    return () => window.clearTimeout(timer)
  }, [busy, words])

  return (
    <div className="flex h-96 w-full max-w-md flex-col rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card">
      <MessageScrollerProvider autoScroll defaultScrollPosition="last-anchor">
        <MessageScroller>
          <MessageScrollerViewport aria-label="Garden help">
            <MessageScrollerContent aria-busy={busy}>
              {turns.slice(0, count).map(({ question, answer }, i) => (
                <React.Fragment key={question}>
                  <MessageScrollerItem messageId={`question-${i}`} scrollAnchor>
                    <Message align="end">
                      <MessageContent>
                        <Bubble>
                          <BubbleContent>{question}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                  <MessageScrollerItem messageId={`answer-${i}`}>
                    <Bubble variant="ghost">
                      <BubbleContent>
                        {i === count - 1 ? answer.split(" ").slice(0, words).join(" ") : answer}
                      </BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>
                </React.Fragment>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <div className="flex justify-center border-t-2 border-border p-3 pb-4">
        <Button
          disabled={busy || count === turns.length}
          onClick={() => {
            setCount(count + 1)
            setWords(1)
          }}
        >
          {turns[count]?.question ?? "That was all"}
        </Button>
      </div>
    </div>
  )
}

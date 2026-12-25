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

const days = 24

export default function Example() {
  const [first, setFirst] = React.useState(17)

  return (
    <div className="h-80 w-full max-w-md rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card">
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport aria-label="Advent calendar">
            {first > 1 && (
              <div className="flex justify-center pt-4 pb-1">
                <Button size="sm" variant="secondary" onClick={() => setFirst(first - 8)}>
                  Earlier
                </Button>
              </div>
            )}
            <MessageScrollerContent>
              {Array.from({ length: days - first + 1 }, (_, i) => first + i).map((day) => (
                <MessageScrollerItem key={day} messageId={`day-${day}`}>
                  <Message align={day % 3 ? "start" : "end"}>
                    <MessageContent>
                      <Bubble variant={day % 3 ? "outline" : "default"}>
                        <BubbleContent>
                          {day % 3 ? `Door ${day} had a chocolate star` : `I ate number ${day}`}
                        </BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction="end">Newest</MessageScrollerButton>
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  )
}

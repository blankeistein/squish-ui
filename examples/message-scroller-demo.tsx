"use client"

import * as React from "react"
import { SendIcon } from "lucide-react"

import { Bubble, BubbleContent } from "@/registry/squish/ui/bubble"
import { Button } from "@/registry/squish/ui/button"
import { Input } from "@/registry/squish/ui/input"
import { Marker, MarkerContent } from "@/registry/squish/ui/marker"
import { Message, MessageContent } from "@/registry/squish/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/squish/ui/message-scroller"
import { Spinner } from "@/registry/squish/ui/spinner"

const start = [
  { id: 1, me: false, text: "Did you see the size of that pumpkin?" },
  { id: 2, me: true, text: "I could sit in it" },
  { id: 3, me: false, text: "They sell it by the kilo, I asked" },
  { id: 4, me: true, text: "How many kilos are we talking about?" },
  { id: 5, me: false, text: "Forty. We would need a wheelbarrow" },
  { id: 6, me: true, text: "My neighbour has one" },
]
const answers = ["Then we have a plan", "I will bring the soup pan", "See you at ten"]

export default function Example() {
  const [messages, setMessages] = React.useState(start)
  const [typing, setTyping] = React.useState(false)
  const timer = React.useRef(0)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function add(text: string, me: boolean) {
    setMessages((all) => [...all, { id: all.length + 1, me, text }])
  }

  return (
    <div className="flex h-96 w-full max-w-md flex-col rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card">
      <MessageScrollerProvider autoScroll>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              <MessageScrollerItem>
                <Marker variant="separator">
                  <MarkerContent>Today</MarkerContent>
                </Marker>
              </MessageScrollerItem>
              {messages.map((message) => (
                <MessageScrollerItem key={message.id} messageId={`${message.id}`}>
                  <Message align={message.me ? "end" : "start"}>
                    <MessageContent>
                      <Bubble variant={message.me ? "default" : "secondary"}>
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
              {typing && (
                <MessageScrollerItem>
                  <Bubble variant="secondary">
                    <BubbleContent>
                      <Spinner aria-label="Cleo is typing" />
                    </BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              )}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <form
        className="flex gap-2 border-t-2 border-border p-3 pb-4"
        onSubmit={(event) => {
          event.preventDefault()
          const text = new FormData(event.currentTarget).get("text")?.toString().trim()
          if (!text) return
          event.currentTarget.reset()
          add(text, true)
          setTyping(true)
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => {
            setTyping(false)
            add(answers[messages.length % answers.length], false)
          }, 1200)
        }}
      >
        <Input name="text" autoComplete="off" aria-label="Message" placeholder="Write to Cleo" />
        <Button type="submit" size="icon" aria-label="Send">
          <SendIcon />
        </Button>
      </form>
    </div>
  )
}

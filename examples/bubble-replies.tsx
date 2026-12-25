"use client"

import * as React from "react"

import { Bubble, BubbleContent } from "@/registry/squish/ui/bubble"

const replies = ["At the door", "With the neighbours", "Next week"]

export default function Example() {
  const [reply, setReply] = React.useState<string>()

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Bubble variant="secondary">
        <BubbleContent>Where can we leave your parcel?</BubbleContent>
      </Bubble>
      {reply ? (
        <Bubble align="end">
          <BubbleContent>{reply}</BubbleContent>
        </Bubble>
      ) : (
        <div className="flex flex-wrap justify-end gap-3">
          {replies.map((text) => (
            <Bubble key={text} align="end" variant="outline">
              <BubbleContent render={<button type="button" />} onClick={() => setReply(text)}>
                {text}
              </BubbleContent>
            </Bubble>
          ))}
        </div>
      )}
    </div>
  )
}

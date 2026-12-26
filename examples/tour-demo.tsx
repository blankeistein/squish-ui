"use client"

import * as React from "react"
import { FlameIcon, HeartIcon } from "lucide-react"

import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import { Progress } from "@/registry/squish/ui/progress"
import { Tour } from "@/registry/squish/ui/tour"

export default function Example() {
  const [open, setOpen] = React.useState(false)
  const streak = React.useRef<HTMLSpanElement>(null)
  const hearts = React.useRef<HTMLSpanElement>(null)
  const goal = React.useRef<HTMLDivElement>(null)

  return (
    <div className="flex w-full max-w-sm flex-col gap-7">
      <div className="flex justify-between">
        <span ref={streak} className="rounded-full">
          <Badge variant="warning">
            <FlameIcon /> 12 days
          </Badge>
        </span>
        <span ref={hearts} className="rounded-full">
          <Badge variant="destructive">
            <HeartIcon /> 5 hearts
          </Badge>
        </span>
      </div>
      <div ref={goal} className="rounded-lg">
        <Progress value={60} aria-label="Goal for today" />
      </div>
      <Button className="self-center" onClick={() => setOpen(true)}>
        Show me around
      </Button>
      <Tour
        open={open}
        onOpenChange={setOpen}
        steps={[
          { title: "Welcome!", description: "This takes ten seconds. Ready?" },
          { target: streak, title: "Your streak", description: "It grows with every day you practise." },
          { target: hearts, title: "Your hearts", description: "A mistake costs one. They come back by themselves." },
          { target: goal, title: "Your goal", description: "Fill the bar and you are done for today." },
        ]}
      />
    </div>
  )
}

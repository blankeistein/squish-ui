"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { ProgressRing, ProgressRingContent } from "@/registry/squish/ui/progress-ring"

export default function Example() {
  const [minutes, setMinutes] = React.useState(10)
  const done = minutes >= 20

  return (
    <div className="grid justify-items-center gap-6">
      <ProgressRing
        value={minutes}
        max={20}
        variant={done ? "success" : "default"}
        aria-label="Goal for today"
        className="size-40"
      >
        <ProgressRingContent className="text-4xl">
          {done ? <CheckIcon className="size-16 stroke-[4]! text-success" /> : minutes}
          {!done && <span className="mt-1 text-sm font-bold text-muted-foreground">of 20 min</span>}
        </ProgressRingContent>
      </ProgressRing>
      <Button onClick={() => setMinutes(done ? 0 : minutes + 5)}>
        {done ? "Start again" : "Practise 5 minutes"}
      </Button>
    </div>
  )
}

"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import { Progress } from "@/registry/squish/ui/progress"

export default function Example() {
  const [value, setValue] = React.useState(40)

  return (
    <div className="grid w-full max-w-sm justify-items-center gap-6">
      <Progress value={value} aria-label="Lesson" className="w-full" />
      <Button size="sm" onClick={() => setValue(value >= 100 ? 0 : value + 20)}>
        {value >= 100 ? "Start again" : "Next question"}
      </Button>
    </div>
  )
}

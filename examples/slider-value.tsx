"use client"

import * as React from "react"

import { Slider } from "@/registry/squish/ui/slider"

export default function Example() {
  const [minutes, setMinutes] = React.useState(15)

  return (
    <div className="w-full max-w-sm">
      <p className="flex justify-between font-bold">
        Daily goal
        <span className="text-muted-foreground tabular-nums">{minutes} min</span>
      </p>
      <Slider
        aria-label="Daily goal"
        getAriaValueText={(_, value) => `${value} minutes`}
        min={5}
        max={60}
        step={5}
        value={minutes}
        onValueChange={setMinutes}
      />
    </div>
  )
}

"use client"

import { Badge } from "@/registry/squish/ui/badge"
import { DirectionProvider, useDirection } from "@/registry/squish/ui/direction"

function Reading() {
  const direction = useDirection()
  return (
    <Badge variant="secondary">
      {direction === "rtl" ? "Right to left" : "Left to right"}
    </Badge>
  )
}

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Reading />
      <DirectionProvider direction="rtl">
        <Reading />
      </DirectionProvider>
    </div>
  )
}

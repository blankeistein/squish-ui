"use client"

import * as React from "react"

import {
  SortableHandle,
  SortableItem,
  SortableList,
} from "@/registry/squish/ui/sortable-list"

const STEPS: Record<string, string> = {
  bake: "Bake for 45 minutes",
  mix: "Mix flour, butter and eggs",
  fill: "Add the apples",
  roll: "Roll out the dough",
}

export default function Example() {
  const [order, setOrder] = React.useState(Object.keys(STEPS))

  return (
    <SortableList
      value={order}
      onValueChange={setOrder}
      aria-label="How to bake a pie"
      className="max-w-sm"
    >
      {order.map((id) => (
        <SortableItem key={id} value={id} label={STEPS[id]}>
          <SortableHandle />
          {STEPS[id]}
        </SortableItem>
      ))}
    </SortableList>
  )
}

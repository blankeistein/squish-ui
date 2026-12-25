"use client"

import * as React from "react"
import type { DateRange } from "react-day-picker"

import { Calendar } from "@/registry/squish/ui/calendar"
import { Card } from "@/registry/squish/ui/card"

export default function Example() {
  const [stay, setStay] = React.useState<DateRange | undefined>({
    from: new Date(2027, 6, 7),
    to: new Date(2027, 6, 13),
  })

  return (
    <Card className="p-4">
      <Calendar
        mode="range"
        selected={stay}
        onSelect={setStay}
        defaultMonth={new Date(2027, 6)}
      />
    </Card>
  )
}

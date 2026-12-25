"use client"

import * as React from "react"

import { Calendar } from "@/registry/squish/ui/calendar"
import { Card } from "@/registry/squish/ui/card"

const booked = [new Date(2027, 8, 7), { from: new Date(2027, 8, 14), to: new Date(2027, 8, 17) }]

export default function Example() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Card className="p-4">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2027, 8)}
        disabled={[{ dayOfWeek: [0, 6] }, ...booked]}
        footer="Closed on weekends"
      />
    </Card>
  )
}

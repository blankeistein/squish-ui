"use client"

import * as React from "react"

import { Calendar } from "@/registry/squish/ui/calendar"
import { Card } from "@/registry/squish/ui/card"

export default function Example() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2027, 5, 12))

  return (
    <Card className="p-4">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2027, 5)}
      />
    </Card>
  )
}

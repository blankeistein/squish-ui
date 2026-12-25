"use client"

import * as React from "react"

import { Calendar } from "@/registry/squish/ui/calendar"
import { Card } from "@/registry/squish/ui/card"

export default function Example() {
  const [birthday, setBirthday] = React.useState<Date>()

  return (
    <Card className="p-4">
      <Calendar
        mode="single"
        captionLayout="dropdown"
        selected={birthday}
        onSelect={setBirthday}
        defaultMonth={new Date(1998, 3)}
        startMonth={new Date(1940, 0)}
        endMonth={new Date(2020, 11)}
      />
    </Card>
  )
}

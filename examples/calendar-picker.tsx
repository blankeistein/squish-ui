"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { Calendar } from "@/registry/squish/ui/calendar"
import { Field, FieldLabel } from "@/registry/squish/ui/field"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/squish/ui/popover"

export default function Example() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date>()

  return (
    <Field className="w-64">
      <FieldLabel htmlFor="party">Party on</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id="party"
          render={<Button variant="outline" className="justify-start px-4" />}
        >
          <CalendarIcon className="text-muted-foreground" />
          {date ? (
            date.toLocaleDateString("en-US", { dateStyle: "long" })
          ) : (
            <span className="text-muted-foreground">Pick a day</span>
          )}
        </PopoverTrigger>
        <PopoverContent className="w-auto" align="start" aria-label="Pick a day">
          <Calendar
            mode="single"
            autoFocus
            selected={date}
            defaultMonth={date}
            onSelect={(day) => {
              setDate(day)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}

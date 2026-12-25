"use client"

import { toast } from "sonner"

import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <Button
      onClick={() =>
        toast.success("Table booked", { description: "Friday at 19:30, for four" })
      }
    >
      Book a table
    </Button>
  )
}

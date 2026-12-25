"use client"

import { toast } from "sonner"

import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Booking cancelled", {
          action: {
            label: "Undo",
            onClick: () => toast.success("Your table is back"),
          },
        })
      }
    >
      Cancel booking
    </Button>
  )
}

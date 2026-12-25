"use client"

import { toast } from "sonner"

import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.info("New message from Ines", {
          position: "top-center",
          closeButton: true,
          duration: 10000,
        })
      }
    >
      Show at the top
    </Button>
  )
}

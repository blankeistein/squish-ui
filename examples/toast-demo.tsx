"use client"

import { Button } from "@/registry/squish/ui/button"
import { toast } from "@/registry/squish/ui/toast"

export default function Example() {
  return (
    <Button
      onClick={() =>
        toast.add({
          title: "Changes saved",
          description: "Everyone can see them now",
          type: "success",
        })
      }
    >
      Save
    </Button>
  )
}

"use client"

import { Button } from "@/registry/squish/ui/button"
import { toast } from "@/registry/squish/ui/toast"

export default function Example() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({
          title: "Message archived",
          type: "info",
          actionProps: {
            children: "Undo",
            onClick: () => toast.add({ title: "Message restored", type: "success" }),
          },
        })
      }
    >
      Archive
    </Button>
  )
}

"use client"

import { Button } from "@/registry/squish/ui/button"
import { toast } from "@/registry/squish/ui/toast"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-5">
      <Button
        variant="outline"
        onClick={() => toast.add({ title: "Two people joined", type: "info" })}
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.add({ title: "Storage almost full", type: "warning" })}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            title: "Could not send",
            description: "Check your connection and try again",
            type: "error",
          })
        }
      >
        Error
      </Button>
    </div>
  )
}

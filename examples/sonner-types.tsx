"use client"

import { toast } from "sonner"

import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-5">
      <Button variant="outline" onClick={() => toast("Link copied")}>
        Plain
      </Button>
      <Button variant="outline" onClick={() => toast.info("The kitchen closes at ten")}>
        Info
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Two seats left")}>
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("Could not book", { description: "Try again in a minute" })
        }
      >
        Error
      </Button>
    </div>
  )
}

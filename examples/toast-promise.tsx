"use client"

import { Button } from "@/registry/squish/ui/button"
import { toast } from "@/registry/squish/ui/toast"

function upload() {
  return new Promise((done) => setTimeout(done, 1800))
}

export default function Example() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(upload(), {
          loading: "Uploading photo",
          success: "Photo uploaded",
          error: "Upload failed",
        })
      }
    >
      Upload
    </Button>
  )
}

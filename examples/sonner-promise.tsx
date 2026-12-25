"use client"

import { toast } from "sonner"

import { Button } from "@/registry/squish/ui/button"

function send() {
  return new Promise<{ guests: number }>((done) =>
    setTimeout(() => done({ guests: 12 }), 1800)
  )
}

export default function Example() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(send(), {
          loading: "Sending invitations",
          success: ({ guests }) => `Sent to ${guests} people`,
          error: "Could not send",
        })
      }
    >
      Send invitations
    </Button>
  )
}

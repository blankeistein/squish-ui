"use client"

import { Button } from "@/registry/squish/ui/button"
import { confetti } from "@/registry/squish/ui/confetti"

export default function Example() {
  return (
    <Button size="lg" onClick={(event) => confetti(event.currentTarget)}>
      I did it!
    </Button>
  )
}

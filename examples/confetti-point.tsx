"use client"

import { Button } from "@/registry/squish/ui/button"
import { confetti } from "@/registry/squish/ui/confetti"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <Button variant="pop" onClick={() => confetti(null, { count: 200 })}>
        A lot of it
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          confetti({ x: 0, y: window.innerHeight * 0.7 })
          confetti({ x: window.innerWidth, y: window.innerHeight * 0.7 })
        }}
      >
        From both sides
      </Button>
    </div>
  )
}

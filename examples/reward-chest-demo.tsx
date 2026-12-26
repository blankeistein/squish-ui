"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import { RewardChest } from "@/registry/squish/ui/reward-chest"

export default function Example() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-7">
      <RewardChest open={open} onOpenChange={setOpen}>
        <span className="block text-4xl" aria-hidden>
          🍪
        </span>
        <span className="text-xl">+50 cookies</span>
      </RewardChest>
      <Button size="sm" variant="outline" disabled={!open} onClick={() => setOpen(false)}>
        Close it again
      </Button>
    </div>
  )
}

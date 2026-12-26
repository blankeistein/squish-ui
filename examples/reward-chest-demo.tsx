"use client"

import * as React from "react"
import { GemIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { RewardChest, RewardChestIcon } from "@/registry/squish/ui/reward-chest"

export default function Example() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-7">
      <RewardChest open={open} onOpenChange={setOpen}>
        <RewardChestIcon>
          <GemIcon />
        </RewardChestIcon>
        <span className="text-xl">+50 gems</span>
      </RewardChest>
      <Button size="sm" variant="outline" disabled={!open} onClick={() => setOpen(false)}>
        Close it again
      </Button>
    </div>
  )
}

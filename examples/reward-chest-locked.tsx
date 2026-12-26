import { CrownIcon, ZapIcon } from "lucide-react"

import { RewardChest, RewardChestIcon } from "@/registry/squish/ui/reward-chest"

export default function Example() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-x-12 gap-y-6 text-center font-bold">
      <div>
        <RewardChest className="w-28 pt-18" defaultOpen aria-label="First chest">
          <RewardChestIcon className="mb-0 size-12">
            <CrownIcon />
          </RewardChestIcon>
          <span className="sr-only">A crown</span>
        </RewardChest>
        <p className="mt-3">Opened</p>
      </div>
      <div>
        <RewardChest className="w-28 pt-18" aria-label="Open the second chest">
          <RewardChestIcon className="mb-0 size-12">
            <ZapIcon />
          </RewardChestIcon>
          <span className="sr-only">Double points</span>
        </RewardChest>
        <p className="mt-3">Ready</p>
      </div>
      <div>
        <RewardChest className="w-28 pt-18" disabled aria-label="Third chest, locked" />
        <p className="mt-3 text-muted-foreground">3 lessons to go</p>
      </div>
    </div>
  )
}

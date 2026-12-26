import { HeartIcon } from "lucide-react"

import { RewardChest, RewardChestIcon } from "@/registry/squish/ui/reward-chest"

export default function Example() {
  return (
    <RewardChest look="gift" aria-label="Open your gift">
      <RewardChestIcon className="bg-destructive text-destructive-foreground [--edge:var(--destructive-edge)]">
        <HeartIcon className="fill-current" />
      </RewardChestIcon>
      <span className="text-xl">An extra life</span>
    </RewardChest>
  )
}

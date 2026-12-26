import { RewardChest } from "@/registry/squish/ui/reward-chest"

export default function Example() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-x-12 gap-y-6 text-center font-bold">
      <div>
        <RewardChest className="w-28 pt-14" defaultOpen aria-label="First chest">
          <span className="text-4xl">🥐</span>
        </RewardChest>
        <p className="mt-3">Opened</p>
      </div>
      <div>
        <RewardChest className="w-28 pt-14" aria-label="Open the second chest">
          <span className="text-4xl">🍩</span>
        </RewardChest>
        <p className="mt-3">Ready</p>
      </div>
      <div>
        <RewardChest className="w-28 pt-14" disabled aria-label="Third chest, locked" />
        <p className="mt-3 text-muted-foreground">3 lessons to go</p>
      </div>
    </div>
  )
}

import { BookOpenIcon, HeadphonesIcon, TrophyIcon } from "lucide-react"

import {
  LessonPath,
  LessonPathItem,
  LessonPathLabel,
  LessonPathNode,
} from "@/registry/squish/ui/lesson-path"
import { RewardChest } from "@/registry/squish/ui/reward-chest"

export default function Example() {
  return (
    <LessonPath aria-label="Unit 2" className="max-w-sm">
      <LessonPathItem>
        <LessonPathNode label="Read a recipe" state="done">
          <BookOpenIcon />
        </LessonPathNode>
        <LessonPathLabel>Read a recipe</LessonPathLabel>
      </LessonPathItem>
      <LessonPathItem>
        <LessonPathNode label="Listen to the oven" state="current" progress={50}>
          <HeadphonesIcon />
        </LessonPathNode>
        <LessonPathLabel>Listen to the oven</LessonPathLabel>
      </LessonPathItem>
      <LessonPathItem>
        <RewardChest className="w-24 pt-4" aria-label="Open the chest" />
      </LessonPathItem>
      <LessonPathItem>
        <LessonPathNode label="The big bake" disabled>
          <TrophyIcon />
        </LessonPathNode>
        <LessonPathLabel>The big bake</LessonPathLabel>
      </LessonPathItem>
    </LessonPath>
  )
}

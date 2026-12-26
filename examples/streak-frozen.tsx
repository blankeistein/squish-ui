import { Streak, StreakDay, StreakWeek } from "@/registry/squish/ui/streak"

export default function Example() {
  return (
    <Streak>
      <StreakWeek aria-label="Last week" className="mt-0">
        <StreakDay state="done" label="Monday, done">M</StreakDay>
        <StreakDay state="missed" label="Tuesday, missed">T</StreakDay>
        <StreakDay state="done" label="Wednesday, done">W</StreakDay>
        <StreakDay state="frozen" label="Thursday, streak frozen">T</StreakDay>
        <StreakDay state="done" label="Friday, done">F</StreakDay>
        <StreakDay state="done" label="Saturday, done">S</StreakDay>
        <StreakDay today label="Sunday">S</StreakDay>
      </StreakWeek>
    </Streak>
  )
}

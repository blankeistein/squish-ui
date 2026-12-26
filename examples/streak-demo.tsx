"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import {
  Streak,
  StreakCount,
  StreakDay,
  StreakFlame,
  StreakLabel,
  StreakWeek,
} from "@/registry/squish/ui/streak"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const TODAY = 4

export default function Example() {
  const [done, setDone] = React.useState(false)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-7">
      <Streak>
        <StreakFlame lit={done} />
        <StreakCount>{done ? 12 : 11}</StreakCount>
        <StreakLabel>day streak</StreakLabel>
        <StreakWeek aria-label="This week">
          {DAYS.map((day, index) => {
            const baked = index < TODAY || (index === TODAY && done)
            return (
              <StreakDay
                key={day}
                state={baked ? "done" : "upcoming"}
                today={index === TODAY}
                label={baked ? `${day}, done` : day}
              >
                {day[0]}
              </StreakDay>
            )
          })}
        </StreakWeek>
      </Streak>
      <Button variant={done ? "outline" : "default"} onClick={() => setDone(!done)}>
        {done ? "Start again" : "Finish today’s lesson"}
      </Button>
    </div>
  )
}

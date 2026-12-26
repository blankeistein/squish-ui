"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import {
  LessonPath,
  LessonPathDescription,
  LessonPathHeader,
  LessonPathItem,
  LessonPathNode,
  LessonPathTitle,
} from "@/registry/squish/ui/lesson-path"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/squish/ui/popover"

const LEVELS = ["Flour and eggs", "Kneading", "Rolling out", "The filling", "Into the oven"]
const LESSONS = 4

export default function Example() {
  const [current, setCurrent] = React.useState(2)
  const [lesson, setLesson] = React.useState(1)

  function practise() {
    if (lesson + 1 < LESSONS) return setLesson(lesson + 1)
    setLesson(0)
    setCurrent(current + 1)
  }

  return (
    <div className="w-full max-w-sm">
      <LessonPathHeader>
        <div>
          <LessonPathTitle>Unit 1</LessonPathTitle>
          <LessonPathDescription>Bake your first pie</LessonPathDescription>
        </div>
      </LessonPathHeader>
      <LessonPath aria-label="Unit 1" className="mt-14">
        {LEVELS.map((level, index) => {
          const state = index < current ? "done" : index === current ? "current" : "locked"
          return (
            <LessonPathItem key={level}>
              <Popover>
                <PopoverTrigger
                  render={
                    <LessonPathNode
                      label={level}
                      state={state}
                      progress={(lesson / LESSONS) * 100}
                      hint="Start"
                    />
                  }
                />
                <PopoverContent sideOffset={state === "current" ? 32 : 20}>
                  <PopoverHeader>
                    <PopoverTitle>{level}</PopoverTitle>
                    <PopoverDescription>
                      {state === "done" && "You know this one. Practise to keep it fresh."}
                      {state === "current" && `Lesson ${lesson + 1} of ${LESSONS}`}
                      {state === "locked" && "Finish the levels above to open this one."}
                    </PopoverDescription>
                  </PopoverHeader>
                  {state !== "locked" && (
                    <PopoverClose
                      render={<Button className="mb-(--depth)" />}
                      onClick={state === "current" ? practise : undefined}
                    >
                      {state === "done" ? "Practise" : "Start"}
                    </PopoverClose>
                  )}
                </PopoverContent>
              </Popover>
            </LessonPathItem>
          )
        })}
      </LessonPath>
    </div>
  )
}

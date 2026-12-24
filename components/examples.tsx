"use client"

import * as React from "react"
import { CoffeeIcon, MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/registry/squish/ui/progress"
import {
  RadioCard,
  RadioCardDescription,
  RadioCardGroup,
  RadioCardTitle,
} from "@/registry/squish/ui/radio-card"
import { Switch } from "@/registry/squish/ui/switch"

const SIZES = [
  { id: "small", name: "Small", detail: "240 ml", price: 3.2 },
  { id: "medium", name: "Medium", detail: "350 ml", price: 3.9 },
  { id: "large", name: "Large", detail: "470 ml", price: 4.5 },
]

function CoffeeOrder() {
  const [size, setSize] = React.useState("medium")
  const [count, setCount] = React.useState(1)
  const price = SIZES.find((s) => s.id === size)!.price

  return (
    <Card>
      <CardHeader>
        <CardTitle>Oat latte</CardTitle>
        <CardDescription>Ready for pickup in 6 minutes</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioCardGroup
          aria-label="Cup size"
          value={size}
          onValueChange={(v) => setSize(v as string)}
        >
          {SIZES.map((s) => (
            <RadioCard key={s.id} value={s.id}>
              <RadioCardTitle>{s.name}</RadioCardTitle>
              <RadioCardDescription>
                {s.detail}, ${s.price.toFixed(2)}
              </RadioCardDescription>
            </RadioCard>
          ))}
        </RadioCardGroup>
      </CardContent>
      <CardFooter className="mt-auto pb-1">
        <Button
          size="icon"
          variant="secondary"
          aria-label="Remove one"
          disabled={count === 1}
          onClick={() => setCount(count - 1)}
        >
          <MinusIcon />
        </Button>
        <span className="w-5 text-center font-extrabold tabular-nums" aria-live="polite">
          {count}
        </span>
        <Button
          size="icon"
          variant="secondary"
          aria-label="Add one"
          onClick={() => setCount(count + 1)}
        >
          <PlusIcon />
        </Button>
        <Button className="flex-1 px-3">
          <CoffeeIcon /> ${(price * count).toFixed(2)}
        </Button>
      </CardFooter>
    </Card>
  )
}

function SavingsGoal() {
  const goal = 1200
  const [saved, setSaved] = React.useState(780)
  const add = (n: number) => setSaved((s) => Math.min(goal, s + n))
  const done = saved >= goal

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lisbon trip</CardTitle>
        <CardDescription>
          {done ? "Goal reached. Time to book." : `$${goal - saved} left to save`}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-6">
        <p className="text-6xl font-black tracking-tight tabular-nums">${saved}</p>
        <Progress value={(saved / goal) * 100}>
          <ProgressLabel>Saved so far</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={40}>
          <ProgressLabel>Days of saving</ProgressLabel>
          <ProgressValue>{() => "36 of 90"}</ProgressValue>
        </Progress>
      </CardContent>
      <CardFooter className="mt-auto pb-1">
        {done ? (
          <Button variant="pop" className="flex-1" onClick={() => setSaved(780)}>
            Start again
          </Button>
        ) : (
          <>
            <Button variant="outline" className="flex-1" onClick={() => add(20)}>
              Add $20
            </Button>
            <Button className="flex-1" onClick={() => add(100)}>
              Add $100
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  )
}

const PLANTS = [
  { id: "water", name: "Water the fern", detail: "Every 3 days", on: true },
  { id: "mist", name: "Mist the orchid", detail: "Mornings", on: true },
  { id: "feed", name: "Feed the monstera", detail: "Once a month", on: false },
  { id: "turn", name: "Turn the cactus", detail: "Sundays", on: false },
]

function PlantReminders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Plant reminders</CardTitle>
        <CardDescription>We nudge you, you keep them alive</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-5">
        {PLANTS.map((p) => (
          <label key={p.id} className="flex cursor-pointer items-center gap-4">
            <span className="flex-1">
              <span className="block leading-tight font-bold">{p.name}</span>
              <span className="text-sm text-muted-foreground">{p.detail}</span>
            </span>
            <Switch defaultChecked={p.on} />
          </label>
        ))}
      </CardContent>
      <CardFooter className="mt-auto pb-1">
        <Button variant="pop" className="flex-1">
          Add a plant
        </Button>
      </CardFooter>
    </Card>
  )
}

export function Examples() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <CoffeeOrder />
      <SavingsGoal />
      <PlantReminders />
    </div>
  )
}

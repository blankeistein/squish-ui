"use client"

import { HeartIcon, TrashIcon } from "lucide-react"

import { REPO } from "@/lib/site"
import { Button } from "@/registry/squish/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/squish/ui/card"
import { Progress } from "@/registry/squish/ui/progress"
import { RadioCard, RadioCardGroup, RadioCardTitle } from "@/registry/squish/ui/radio-card"
import { Switch } from "@/registry/squish/ui/switch"

import { CopyButton } from "./copy-button"

const ITEMS = [
  {
    name: "button",
    title: "Button",
    text: "Drops by its full depth, flattens slightly, then springs back. Same variants and sizes as shadcn/ui, plus pop.",
    demo: (
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-5">
          <Button>Default</Button>
          <Button variant="pop">Pop</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">
            <TrashIcon /> Delete
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-5">
          <Button size="lg">Large</Button>
          <Button>Default</Button>
          <Button size="sm">Small</Button>
          <Button size="xs">Tiny</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-5">
          <Button size="icon-lg" variant="pop" aria-label="Like, large">
            <HeartIcon />
          </Button>
          <Button size="icon" variant="pop" aria-label="Like">
            <HeartIcon />
          </Button>
          <Button size="icon-sm" variant="pop" aria-label="Like, small">
            <HeartIcon />
          </Button>
          <Button size="icon-xs" variant="pop" aria-label="Like, tiny">
            <HeartIcon />
          </Button>
          <Button size="icon" variant="outline" aria-label="Delete">
            <TrashIcon />
          </Button>
        </div>
      </div>
    ),
  },
  {
    name: "radio-card",
    title: "Radio Card",
    text: "For choices that deserve room. The chosen card stays pushed halfway in, so selection never depends on colour alone.",
    demo: (
      <RadioCardGroup
        defaultValue="week"
        aria-label="Delivery"
        className="sm:grid-cols-3"
      >
        <RadioCard value="day">
          <RadioCardTitle>Daily</RadioCardTitle>
        </RadioCard>
        <RadioCard value="week">
          <RadioCardTitle>Weekly</RadioCardTitle>
        </RadioCard>
        <RadioCard value="month" disabled>
          <RadioCardTitle>Monthly</RadioCardTitle>
        </RadioCard>
      </RadioCardGroup>
    ),
  },
  {
    name: "switch",
    title: "Switch",
    text: "The thumb is a tiny keycap that stretches towards the other side while you hold it.",
    demo: (
      <div className="flex flex-wrap items-center gap-6">
        <Switch defaultChecked aria-label="Default, on" />
        <Switch aria-label="Default, off" />
        <Switch size="sm" defaultChecked aria-label="Small, on" />
        <Switch size="sm" aria-label="Small, off" />
        <Switch disabled defaultChecked aria-label="Disabled" />
      </div>
    ),
  },
  {
    name: "progress",
    title: "Progress",
    text: "A chunky bar whose fill overshoots a little before it settles. Pass null while the amount is unknown.",
    demo: (
      <div className="grid gap-4">
        <Progress value={72} aria-label="72 percent" />
        <Progress value={30} aria-label="30 percent" />
        <Progress value={null} aria-label="Loading" />
      </div>
    ),
  },
  {
    name: "card",
    title: "Card",
    text: "A raised surface with the same solid edge. It holds still, since it is not a control.",
    demo: (
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>Sunday market</CardTitle>
          <CardDescription>Opens at 8, bring your own bag</CardDescription>
        </CardHeader>
      </Card>
    ),
  },
]

export function Reference() {
  return (
    <div className="divide-y-2 divide-border">
      {ITEMS.map((item) => (
        <section
          key={item.name}
          id={item.name}
          className="grid gap-6 py-10 first:pt-0 last:pb-0 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14"
        >
          <div className="flex flex-col items-start gap-3">
            <h3 className="text-2xl font-extrabold">{item.title}</h3>
            <p className="text-muted-foreground">{item.text}</p>
            <CopyButton
              size="sm"
              variant="outline"
              text={`npx shadcn@latest add ${REPO}/${item.name}`}
            >
              Copy install command
            </CopyButton>
          </div>
          <div className="min-w-0 self-center">{item.demo}</div>
        </section>
      ))}
    </div>
  )
}

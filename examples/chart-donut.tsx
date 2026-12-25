"use client"

import { Label, Pie, PieChart } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/registry/squish/ui/chart"

const config = {
  hours: { label: "Hours" },
  sleep: { label: "Sleep", color: "var(--chart-1)" },
  work: { label: "Work", color: "var(--chart-2)" },
  play: { label: "Play", color: "var(--chart-3)" },
  chores: { label: "Chores", color: "var(--chart-4)" },
} satisfies ChartConfig

const day = [
  { part: "sleep", hours: 8, fill: "var(--color-sleep)" },
  { part: "work", hours: 7, fill: "var(--color-work)" },
  { part: "play", hours: 6, fill: "var(--color-play)" },
  { part: "chores", hours: 3, fill: "var(--color-chores)" },
]

export default function Example() {
  return (
    <ChartContainer config={config} className="aspect-square max-w-80">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="part" />} />
        <Pie
          data={day}
          dataKey="hours"
          nameKey="part"
          innerRadius="58%"
          outerRadius="95%"
          startAngle={90}
          endAngle={-270}
          paddingAngle={2}
          cornerRadius={8}
          stroke="none"
          animationBegin={0}
          animationDuration={700}
        >
          <Label position="center" value="24 h" className="text-3xl font-extrabold" />
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="part" />} />
      </PieChart>
    </ChartContainer>
  )
}

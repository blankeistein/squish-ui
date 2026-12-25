"use client"

import { Bar, BarChart, LabelList, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/registry/squish/ui/chart"

const config = {
  cups: { label: "Cups", color: "var(--chart-1)" },
} satisfies ChartConfig

const week = [
  { day: "Mon", cups: 86 },
  { day: "Tue", cups: 104 },
  { day: "Wed", cups: 97 },
  { day: "Thu", cups: 121 },
  { day: "Fri", cups: 148 },
  { day: "Sat", cups: 182 },
  { day: "Sun", cups: 135 },
]

export default function Example() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Coffee sold</CardTitle>
        <CardDescription>Cups per day, last week</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config}>
          <BarChart data={week} margin={{ top: 24 }}>
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={10} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="cups" fill="var(--color-cups)" radius={[10, 10, 0, 0]} maxBarSize={36} animationDuration={700}>
              <LabelList position="top" offset={8} />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

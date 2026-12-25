"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/registry/squish/ui/chart"

const config = {
  walk: { label: "Walk", color: "var(--chart-1)" },
  bike: { label: "Bike", color: "var(--chart-2)" },
  bus: { label: "Bus", color: "var(--chart-3)" },
} satisfies ChartConfig

const schools = [
  { school: "Hill", walk: 120, bike: 110, bus: 60 },
  { school: "Lake", walk: 80, bike: 140, bus: 40 },
  { school: "Oak", walk: 60, bike: 50, bus: 150 },
  { school: "Port", walk: 150, bike: 70, bus: 30 },
]

export default function Example() {
  return (
    <ChartContainer config={config} className="max-w-lg">
      <BarChart data={schools}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="school" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis tickLine={false} axisLine={false} width={36} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        {Object.keys(config).map((key) => (
          <Bar
            key={key}
            dataKey={key}
            stackId="pupils"
            fill={`var(--color-${key})`}
            // A gap in the colour of the page keeps the parts apart.
            stroke="var(--background)"
            strokeWidth={3}
            radius={8}
            maxBarSize={48}
            animationDuration={700}
          />
        ))}
      </BarChart>
    </ChartContainer>
  )
}

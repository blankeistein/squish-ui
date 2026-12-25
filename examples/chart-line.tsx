"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/registry/squish/ui/chart"

const config = {
  bikes: { label: "Bikes", color: "var(--chart-1)" },
  scooters: { label: "Scooters", color: "var(--chart-2)" },
} satisfies ChartConfig

const months = [
  { month: "Jan", bikes: 210, scooters: 320 },
  { month: "Feb", bikes: 260, scooters: 340 },
  { month: "Mar", bikes: 420, scooters: 390 },
  { month: "Apr", bikes: 560, scooters: 410 },
  { month: "May", bikes: 690, scooters: 450 },
  { month: "Jun", bikes: 790, scooters: 520 },
]

export default function Example() {
  return (
    <ChartContainer config={config} className="max-w-lg">
      <LineChart data={months} margin={{ right: 12 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis tickLine={false} axisLine={false} width={40} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <ChartLegend content={<ChartLegendContent />} />
        {Object.keys(config).map((key) => (
          <Line
            key={key}
            dataKey={key}
            type="monotone"
            stroke={`var(--color-${key})`}
            strokeWidth={3}
            strokeLinecap="round"
            animationDuration={700}
            dot={false}
            activeDot={{ r: 6, stroke: "var(--card)", strokeWidth: 3 }}
          />
        ))}
      </LineChart>
    </ChartContainer>
  )
}

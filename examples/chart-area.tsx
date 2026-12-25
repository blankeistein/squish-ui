"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/registry/squish/ui/chart"

const config = {
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig

const hours = [
  { time: "9:00", visitors: 40 },
  { time: "11:00", visitors: 180 },
  { time: "13:00", visitors: 310 },
  { time: "15:00", visitors: 260 },
  { time: "17:00", visitors: 390 },
  { time: "19:00", visitors: 120 },
]

export default function Example() {
  return (
    <ChartContainer config={config} className="max-w-lg">
      <AreaChart data={hours} margin={{ right: 20 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis tickLine={false} axisLine={false} width={40} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          dataKey="visitors"
          type="monotone"
          stroke="var(--color-visitors)"
          strokeWidth={3}
          fill="var(--color-visitors)"
          fillOpacity={0.15}
          animationDuration={700}
          activeDot={{ r: 6, stroke: "var(--card)", strokeWidth: 3 }}
        />
      </AreaChart>
    </ChartContainer>
  )
}

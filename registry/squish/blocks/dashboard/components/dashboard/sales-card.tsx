"use client"

import * as React from "react"
import { ChartColumnIcon, TableIcon } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardAction,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/squish/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/registry/squish/ui/toggle-group"

import { dateText, PERIODS, wholeMoney, type Period, type statsFor } from "./data"
import { Delta } from "./delta"

const config = {
  sales: { label: "Sales", color: "var(--chart-1)" },
} satisfies ChartConfig

/** The number that matters most, with the days behind it. */
export function SalesCard({
  period,
  stats: { now, before, points },
}: {
  period: Period
  stats: ReturnType<typeof statsFor>
}) {
  const [view, setView] = React.useState("chart")
  const { bucket, label } = PERIODS[period]
  const short = (date: number) =>
    dateText(date, period === "week" ? { weekday: "short" } : { month: "short", day: "numeric" })
  const long = (date: number) =>
    (bucket > 1
      ? `Week of ${dateText(date, { month: "short", day: "numeric" })}`
      : dateText(date, { weekday: "short", month: "short", day: "numeric" })) +
    // The last one is not over yet.
    (date === points.at(-1)?.date ? ", so far" : "")

  return (
    <Card>
      <CardHeader>
        <CardDescription>Sales</CardDescription>
        <CardTitle className="flex flex-wrap items-center gap-x-4 gap-y-2 text-5xl font-black">
          {wholeMoney(now.sales)}
          <Delta now={now.sales} before={before.sales} label={label} />
        </CardTitle>
        <CardAction>
          <ToggleGroup
            spacing={0}
            size="sm"
            aria-label="Show as"
            value={[view]}
            onValueChange={([next]) => next && setView(next)}
          >
            <ToggleGroupItem value="chart" aria-label="Chart">
              <ChartColumnIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="table" aria-label="Table">
              <TableIcon />
            </ToggleGroupItem>
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent>
        {view === "chart" ? (
          <ChartContainer config={config} className="aspect-auto h-72 min-h-0 lg:h-92">
            <BarChart data={points} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={short}
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                interval={period === "week" ? 0 : "preserveStartEnd"}
                minTickGap={24}
              />
              <YAxis
                tickFormatter={wholeMoney}
                tickLine={false}
                axisLine={false}
                tickCount={4}
                width="auto"
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(_, payload) => long(payload[0].payload.date)}
                    formatter={(value, _name, item) => (
                      <dl className="grid flex-1 grid-cols-[1fr_auto] gap-x-4 gap-y-1 [&_dd]:text-end [&_dd]:font-bold [&_dd]:tabular-nums [&_dt]:text-muted-foreground">
                        <dt>Sales</dt>
                        <dd>{wholeMoney(Number(value))}</dd>
                        <dt>{label} earlier</dt>
                        <dd>{wholeMoney(item.payload.before)}</dd>
                      </dl>
                    )}
                  />
                }
              />
              <Bar
                dataKey="sales"
                fill="var(--color-sales)"
                radius={[8, 8, 0, 0]}
                maxBarSize={36}
                animationDuration={500}
              />
            </BarChart>
          </ChartContainer>
        ) : (
          <div tabIndex={0} role="region" aria-label="Sales table" className="h-72 lg:h-92 overflow-y-auto pb-(--depth) outline-hidden focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{bucket > 1 ? "Week" : "Day"}</TableHead>
                  <TableHead className="text-end">Sales</TableHead>
                  <TableHead className="text-end">{label} earlier</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {points.toReversed().map((point) => (
                  <TableRow key={point.date}>
                    <TableCell>{long(point.date)}</TableCell>
                    <TableCell className="text-end font-bold tabular-nums">
                      {wholeMoney(point.sales)}
                    </TableCell>
                    <TableCell className="text-end text-muted-foreground tabular-nums">
                      {wholeMoney(point.before)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

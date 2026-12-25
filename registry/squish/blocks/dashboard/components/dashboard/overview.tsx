"use client"

import * as React from "react"
import { PartyPopperIcon } from "lucide-react"

import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/squish/ui/empty"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/squish/ui/item"
import { Progress } from "@/registry/squish/ui/progress"
import { ToggleGroup, ToggleGroupItem } from "@/registry/squish/ui/toggle-group"

import {
  countOf,
  dateText,
  GOAL,
  linesText,
  money,
  PERIODS,
  PRODUCTS,
  salesOf,
  statsFor,
  TODAY,
  wholeMoney,
  type Order,
  type Period,
  type Status,
} from "./data"
import { Delta } from "./delta"
import { SalesCard } from "./sales-card"
import { STATUS_COLORS } from "./status"

/** What the key on an order says, and where it takes the order. */
const NEXT: Partial<Record<Status, { text: string; status: Status }>> = {
  New: { text: "Start", status: "Baking" },
  Baking: { text: "Done", status: "Ready" },
  Ready: { text: "Hand over", status: "Picked up" },
}

export function Overview({
  orders,
  onStatusChange,
  onSeeOrders,
}: {
  orders: Order[]
  onStatusChange: (id: number, status: Status) => void
  onSeeOrders: () => void
}) {
  const [period, setPeriod] = React.useState<Period>("week")
  const stats = React.useMemo(() => statsFor(period, orders), [period, orders])
  const { label } = PERIODS[period]

  return (
    <div className="grid gap-10">
      <section aria-labelledby="today" className="grid gap-5">
        <h2 id="today" className="text-2xl font-extrabold">
          {dateText(TODAY, { weekday: "long", month: "long", day: "numeric" })}
        </h2>
        <div className="grid items-start gap-x-6 gap-y-8 *:min-w-0 lg:grid-cols-3">
          <NextUp
            orders={orders}
            onStatusChange={onStatusChange}
            onSeeOrders={onSeeOrders}
          />
          <div className="grid gap-x-6 gap-y-8 sm:max-lg:grid-cols-2 sm:max-lg:items-start">
            <Goal orders={orders} />
            <ToBake orders={orders} />
          </div>
        </div>
      </section>

      <section aria-labelledby="sales" className="grid gap-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h2 id="sales" className="text-2xl font-extrabold">How it is going</h2>
          <ToggleGroup
            spacing={0}
            aria-label="Period"
            value={[period]}
            onValueChange={([next]) => next && setPeriod(next as Period)}
          >
            {Object.entries(PERIODS).map(([key, { label }]) => (
              <ToggleGroupItem key={key} value={key}>{label}</ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className="grid items-start gap-x-6 gap-y-8 *:min-w-0 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <SalesCard period={period} stats={stats} />
          </div>
          <div className="grid gap-x-6 gap-y-8 sm:max-lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-4 sm:max-lg:grid-cols-1">
              <Stat title="Orders" value={stats.now.orders.toLocaleString("en-US")}>
                <Delta now={stats.now.orders} before={stats.before.orders} label={label} />
              </Stat>
              <Stat title="Per order" value={money(stats.now.sales / stats.now.orders)}>
                <Delta
                  now={stats.now.sales / stats.now.orders}
                  before={stats.before.sales / stats.before.orders}
                  label={label}
                />
              </Stat>
            </div>
            <BestSellers best={stats.best} />
          </div>
        </div>
      </section>
    </div>
  )
}

function NextUp({
  orders,
  onStatusChange,
  onSeeOrders,
}: React.ComponentProps<typeof Overview>) {
  const open = orders
    .filter((order) => order.status !== "Picked up")
    .sort((a, b) => a.time.localeCompare(b.time) || a.id - b.id)

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Next up</CardTitle>
        <CardDescription>
          {open.length === 1 ? "1 order" : `${open.length} orders`} to go
        </CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={onSeeOrders}>
            All orders
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 sm:px-4">
        {open.length === 0 ? (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <PartyPopperIcon />
              </EmptyMedia>
              <EmptyTitle>All done</EmptyTitle>
              <EmptyDescription>Every order is with its owner. Time for coffee.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ItemGroup className="gap-1">
            {open.slice(0, 4).map((order) => {
              const next = NEXT[order.status]!
              return (
                <Item key={order.id} size="sm" className="flex-nowrap px-2">
                  <ItemMedia
                    variant="icon"
                    className="w-14! text-sm font-extrabold tabular-nums max-[22rem]:hidden sm:w-16! sm:text-base"
                  >
                    {order.time}
                  </ItemMedia>
                  <ItemContent className="min-w-0">
                    <ItemTitle>
                      {/* On the smallest screens the time moves in here. */}
                      <span className="tabular-nums min-[22rem]:hidden">{order.time}</span>
                      {order.guest}
                    </ItemTitle>
                    <ItemDescription>{linesText(order.lines)}</ItemDescription>
                  </ItemContent>
                  <Badge variant={STATUS_COLORS[order.status]} className="max-sm:hidden">
                    {order.status}
                  </Badge>
                  <ItemActions className="justify-end sm:w-30">
                    <Button
                      size="sm"
                      className="max-sm:px-4"
                      variant={order.status === "Ready" ? "default" : "secondary"}
                      aria-label={`${next.text}: order of ${order.guest}`}
                      onClick={() => onStatusChange(order.id, next.status)}
                    >
                      {next.text}
                    </Button>
                  </ItemActions>
                </Item>
              )
            })}
          </ItemGroup>
        )}
      </CardContent>
    </Card>
  )
}

function Goal({ orders }: { orders: Order[] }) {
  const sales = salesOf(orders)
  const left = Math.max(0, GOAL - sales)
  const more = Math.ceil(left / (sales / orders.length))

  return (
    <Card>
      <CardHeader>
        <CardDescription>Goal for today</CardDescription>
        <CardTitle className="text-3xl font-black">
          {wholeMoney(sales)}{" "}
          <span className="text-lg font-bold text-muted-foreground">of {wholeMoney(GOAL)}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <Progress value={Math.min(100, (sales / GOAL) * 100)} aria-label="Goal for today" />
        <p className="text-sm font-bold">
          {left > 0
            ? `About ${more} more ${more === 1 ? "order" : "orders"} to go.`
            : "You made it. Everything from here is extra!"}
        </p>
      </CardContent>
    </Card>
  )
}

/** What the open orders still need from the oven. */
function ToBake({ orders }: { orders: Order[] }) {
  const open = orders.filter(({ status }) => status === "New" || status === "Baking")
  const items = PRODUCTS.map((product) => ({ ...product, count: countOf(open, product.id) }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Still to bake</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-muted-foreground">Nothing. The oven can rest.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {items.map(({ id, name, emoji, count }) => (
              <li
                key={id}
                className="flex items-center gap-2 rounded-[calc(var(--radius)*0.7)] bg-muted px-3 py-1.5 text-lg font-extrabold"
              >
                <span aria-hidden>{emoji}</span>
                {count}
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

function Stat({
  title,
  value,
  children,
}: {
  title: string
  value: string
  children: React.ReactNode
}) {
  return (
    <Card className="gap-3 py-5">
      <CardHeader className="px-5">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-2xl font-black">{value}</CardTitle>
      </CardHeader>
      <CardContent className="px-5">{children}</CardContent>
    </Card>
  )
}

/** One colour for every bar: the length already says who sells most. */
function BestSellers({ best }: { best: ReturnType<typeof statsFor>["best"] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Best sellers</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="grid gap-3.5">
          {best.map((product) => (
            <li key={product.id} className="grid gap-1.5">
              <span className="flex justify-between gap-3 text-sm font-bold">
                <span>
                  <span aria-hidden>{product.emoji}</span> {product.name}
                </span>
                <span className="tabular-nums">
                  {product.sold.toLocaleString("en-US")}
                  <span className="sr-only"> sold</span>
                </span>
              </span>
              <span
                aria-hidden
                className="h-2.5 rounded-full bg-(--chart-1) transition-[width] duration-500 ease-(--ease-release) motion-reduce:transition-none"
                style={{ width: `${(product.sold / best[0].sold) * 100}%` }}
              />
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

/** Sample data. Swap this file for calls to your own server. */

export const STATUSES = ["New", "Baking", "Ready", "Picked up"] as const
export type Status = (typeof STATUSES)[number]

export type Product = {
  id: string
  name: string
  emoji: string
  price: number
  available: boolean
}

export type Order = {
  id: number
  guest: string
  lines: { product: string; count: number }[]
  /** Pick-up time, as HH:MM. */
  time: string
  status: Status
}

export const PRODUCTS: Product[] = [
  { id: "croissant", name: "Croissant", emoji: "🥐", price: 3.2, available: true },
  { id: "sourdough", name: "Sourdough", emoji: "🍞", price: 7.5, available: true },
  { id: "pretzel", name: "Pretzel", emoji: "🥨", price: 2.6, available: true },
  { id: "bagel", name: "Bagel", emoji: "🥯", price: 2.8, available: true },
  { id: "baguette", name: "Baguette", emoji: "🥖", price: 3.4, available: true },
  { id: "cupcake", name: "Cupcake", emoji: "🧁", price: 3.9, available: true },
  { id: "cookie", name: "Cookie", emoji: "🍪", price: 2.2, available: true },
  { id: "lemon-cake", name: "Lemon cake", emoji: "🍰", price: 4.8, available: false },
  { id: "apple-pie", name: "Apple pie", emoji: "🥧", price: 18, available: true },
]

const order = (
  id: number,
  guest: string,
  time: string,
  status: Status,
  lines: Record<string, number>
): Order => ({
  id,
  guest,
  time,
  status,
  lines: Object.entries(lines).map(([product, count]) => ({ product, count })),
})

export const ORDERS: Order[] = [
  order(1056, "Mateo", "12:45", "New", { bagel: 6, croissant: 4 }),
  order(1055, "Priya", "12:15", "New", { "apple-pie": 1, cookie: 6 }),
  order(1054, "Jonas", "12:00", "New", { sourdough: 2, pretzel: 3 }),
  order(1053, "Amara", "11:45", "Baking", { croissant: 8 }),
  order(1052, "Lucía", "11:45", "Baking", { cupcake: 12 }),
  order(1051, "Tom", "11:30", "Ready", { baguette: 2, sourdough: 1 }),
  order(1050, "Hana", "10:45", "Picked up", { croissant: 4, bagel: 2 }),
  order(1049, "Elif", "10:30", "Picked up", { "apple-pie": 1 }),
  order(1048, "Noor", "10:15", "Picked up", { cookie: 10, pretzel: 4 }),
  order(1047, "Sven", "10:00", "Picked up", { sourdough: 3 }),
  order(1046, "Ines", "09:30", "Picked up", { croissant: 6, baguette: 1 }),
  order(1045, "Kofi", "09:15", "Picked up", { bagel: 5 }),
  order(1044, "Mei", "08:45", "Picked up", { cupcake: 4, cookie: 4 }),
  order(1043, "Oskar", "08:30", "Picked up", { croissant: 3, sourdough: 1 }),
]

export const TODAY = Date.UTC(2026, 5, 13)
export const GOAL = 420

export const PERIODS = {
  week: { label: "7 days", days: 7, bucket: 1 },
  month: { label: "30 days", days: 30, bucket: 1 },
  quarter: { label: "13 weeks", days: 91, bucket: 7 },
} as const
export type Period = keyof typeof PERIODS

const DAY = 24 * 60 * 60 * 1000
/** Sunday first. Weekends are busy, and Monday is slow. */
const WEEKDAYS = [1.2, 0.72, 0.84, 0.9, 0.98, 1.16, 1.3]

/** Sales and orders of a day in the past. The same day always gives the same numbers. */
function pastDay(ago: number) {
  const weekday = new Date(TODAY - ago * DAY).getUTCDay()
  const wobble = ((ago * 11) % 23) / 100 - 0.11
  const growth = Math.exp(-ago * 0.0022)
  const sales = Math.round(290 * WEEKDAYS[weekday] * growth * (1 + wobble))
  return { sales, orders: Math.round(sales / (19 + (ago % 5))) }
}

/** Share of all things sold, best first once you sort by it. */
const SHARES: Record<string, number> = {
  croissant: 0.27,
  sourdough: 0.16,
  cookie: 0.14,
  bagel: 0.12,
  cupcake: 0.1,
  pretzel: 0.08,
  baguette: 0.07,
  "lemon-cake": 0.04,
  "apple-pie": 0.02,
}

/** How many of a product are in these orders. */
export const countOf = (orders: Order[], product: string) =>
  orders
    .flatMap((o) => o.lines)
    .reduce((sum, line) => sum + (line.product === product ? line.count : 0), 0)

export const totalOf = (lines: Order["lines"]) =>
  lines.reduce(
    (sum, { product, count }) =>
      sum + count * (PRODUCTS.find((p) => p.id === product)?.price ?? 0),
    0
  )

export const salesOf = (orders: Order[]) =>
  orders.reduce((sum, { lines }) => sum + totalOf(lines), 0)

export const linesText = (lines: Order["lines"]) =>
  lines
    .map(({ product, count }) => `${count}\u00a0×\u00a0${PRODUCTS.find((p) => p.id === product)?.name}`)
    .join(", ")

/** Everything the overview shows for a period, with today still counting. */
export function statsFor(period: Period, todaysOrders: Order[]) {
  const { days, bucket } = PERIODS[period]
  const day = (ago: number) =>
    ago === 0
      ? { sales: salesOf(todaysOrders), orders: todaysOrders.length }
      : pastDay(ago)
  const sum = (from: number, length: number) => {
    let sales = 0
    let orders = 0
    for (let ago = from; ago < from + length; ago++) {
      sales += day(ago).sales
      orders += day(ago).orders
    }
    return { sales, orders }
  }

  const now = sum(0, days)
  const before = sum(days, days)
  const points = Array.from({ length: days / bucket }, (_, i) => {
    const ago = days - (i + 1) * bucket
    return {
      date: TODAY - (ago + bucket - 1) * DAY,
      sales: Math.round(sum(ago, bucket).sales),
      before: Math.round(sum(ago + days, bucket).sales),
    }
  })
  const best = PRODUCTS.map((product) => ({
    ...product,
    sold:
      Math.round((now.orders - todaysOrders.length) * 5 * SHARES[product.id]) +
      countOf(todaysOrders, product.id),
  }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5)

  return { now, before, points, best }
}

const moneyFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
const wholeFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
export const money = (value: number) => moneyFormat.format(value)
export const wholeMoney = (value: number) => wholeFormat.format(value)

/** In UTC, so the server and the browser agree. */
export const dateText = (date: number, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(date)

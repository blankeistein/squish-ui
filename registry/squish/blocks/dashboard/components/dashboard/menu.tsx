"use client"

import { cn } from "cn"

import { Card, CardContent, CardDescription, CardTitle } from "@/registry/squish/ui/card"
import { Switch } from "@/registry/squish/ui/switch"

import { money, countOf, type Order, type Product } from "./data"

/** Turn something off when it runs out, and nobody can order it. */
export function Menu({
  products,
  orders,
  onAvailableChange,
}: {
  products: Product[]
  orders: Order[]
  onAvailableChange: (id: string, available: boolean) => void
}) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-x-5 gap-y-5 sm:gap-y-7">
      {products.map((product) => (
        <li key={product.id}>
          <Card className="gap-0 overflow-hidden py-0 max-sm:flex-row">
            <div
              aria-hidden
              className={cn(
                "grid place-items-center bg-muted text-5xl max-sm:w-26 max-sm:shrink-0 sm:h-32 sm:text-6xl transition-[filter,opacity] duration-300",
                !product.available && "opacity-50 grayscale"
              )}
            >
              {product.emoji}
            </div>
            <CardContent className="grid flex-1 gap-3 p-4 sm:gap-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>{countOf(orders, product.id)} sold today</CardDescription>
                </div>
                <span className="text-lg font-extrabold">{money(product.price)}</span>
              </div>
              <label className="flex cursor-pointer items-center justify-between border-t-2 border-border pt-3 font-bold sm:pt-4">
                {product.available ? "For sale" : "Sold out"}
                <Switch
                  aria-label={`${product.name} for sale`}
                  checked={product.available}
                  onCheckedChange={(available) => onAvailableChange(product.id, available)}
                />
              </label>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  )
}

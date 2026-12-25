"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/squish/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/squish/ui/select"

import { money, totalOf, type Order, type Product } from "./data"

const TIMES = ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"]

export type NewOrderData = Pick<Order, "guest" | "lines" | "time">

export function NewOrder({
  products,
  disabled,
  onAdd,
}: {
  products: Product[]
  disabled?: boolean
  onAdd: (order: NewOrderData) => void
}) {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button disabled={disabled} className="max-sm:px-4" />}>
        <PlusIcon />
        <span className="max-sm:sr-only">New order</span>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        {/* It unmounts with the dialog, so each order starts empty. */}
        <OrderForm
          products={products.filter((product) => product.available)}
          onAdd={(order) => {
            onAdd(order)
            setOpen(false)
          }}
        />
      </DialogContent>
    </Dialog>
  )
}

function OrderForm({
  products,
  onAdd,
}: {
  products: Product[]
  onAdd: (order: NewOrderData) => void
}) {
  const id = React.useId()
  const [guest, setGuest] = React.useState("")
  const [time, setTime] = React.useState(TIMES[0])
  const [counts, setCounts] = React.useState<Record<string, number>>({})
  const [tried, setTried] = React.useState(false)
  const nameInput = React.useRef<HTMLInputElement>(null)

  const lines = Object.entries(counts)
    .filter(([, count]) => count > 0)
    .map(([product, count]) => ({ product, count }))
  const noName = tried && !guest.trim()
  const noItems = tried && lines.length === 0

  function change(product: string, by: number) {
    setCounts((counts) => ({
      ...counts,
      [product]: Math.max(0, (counts[product] ?? 0) + by),
    }))
  }

  return (
    <form
      noValidate
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
        if (!guest.trim()) nameInput.current?.focus()
        else if (lines.length > 0) onAdd({ guest: guest.trim(), time, lines })
      }}
    >
      <DialogHeader>
        <DialogTitle>New order</DialogTitle>
        <DialogDescription>For someone at the counter or on the phone.</DialogDescription>
      </DialogHeader>
      <div className="grid grid-cols-[1fr_7.5rem] items-start gap-4 sm:grid-cols-[1fr_9rem]">
        <Field data-invalid={noName || undefined}>
          <FieldLabel htmlFor={`${id}-guest`}>Name</FieldLabel>
          <Input
            ref={nameInput}
            id={`${id}-guest`}
            value={guest}
            onChange={(event) => setGuest(event.target.value)}
            autoComplete="off"
            aria-invalid={noName || undefined}
            aria-describedby={noName ? `${id}-guest-error` : undefined}
          />
          {noName && <FieldError id={`${id}-guest-error`}>Who is it for?</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor={`${id}-time`}>Pick-up</FieldLabel>
          <Select value={time} onValueChange={(next) => next && setTime(next)}>
            <SelectTrigger id={`${id}-time`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TIMES.map((time) => (
                <SelectItem key={time} value={time}>{time}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <fieldset
        className="grid gap-2"
        aria-describedby={noItems ? `${id}-items-error` : undefined}
      >
        <legend className="mb-2 text-sm font-bold">Items</legend>
        <ul className="grid gap-x-6 gap-y-3">
          {products.map((product) => {
            const count = counts[product.id] ?? 0
            return (
              <li key={product.id} className="flex items-center gap-3">
                <span aria-hidden className="text-2xl">{product.emoji}</span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="font-bold">{product.name}</span>
                  <span className="block text-sm text-muted-foreground">
                    {money(product.price)}
                  </span>
                </span>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  aria-label={`One ${product.name} less`}
                  disabled={count === 0}
                  focusableWhenDisabled
                  onClick={() => change(product.id, -1)}
                >
                  <MinusIcon />
                </Button>
                <output
                  aria-label={product.name}
                  className="w-7 text-center text-lg font-extrabold tabular-nums"
                >
                  {count}
                </output>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  aria-label={`One ${product.name} more`}
                  onClick={() => change(product.id, 1)}
                >
                  <PlusIcon />
                </Button>
              </li>
            )
          })}
        </ul>
        {noItems && (
          <FieldError id={`${id}-items-error`}>Add at least one thing.</FieldError>
        )}
      </fieldset>
      <DialogFooter className="items-center">
        <p className="me-auto text-lg font-extrabold max-sm:order-last">
          Total {money(totalOf(lines))}
        </p>
        <DialogClose render={<Button variant="outline" className="max-sm:w-full" />}>
          Close
        </DialogClose>
        <Button type="submit" className="max-sm:w-full">Add order</Button>
      </DialogFooter>
    </form>
  )
}

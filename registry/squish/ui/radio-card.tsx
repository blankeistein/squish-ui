"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

import { startPress } from "@/registry/squish/ui/pressable"

function RadioCardGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-card-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

function RadioCard({
  className,
  children,
  onPointerDown,
  ...props
}: Omit<RadioPrimitive.Root.Props, "children"> & {
  children?: React.ReactNode
}) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-card"
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(
        "group/radio-card squish flex cursor-pointer items-center gap-3 rounded-(--radius) border-2 border-border bg-card px-4 py-3 text-start text-card-foreground outline-none select-none [--edge:var(--card-edge)] [--squish-x:1] [--squish-y:0.985]",
        "hover:bg-accent focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
        // A chosen card stays pushed halfway in, like a latched key.
        "data-checked:squish-latched data-checked:border-ring data-checked:[--edge:var(--ring)]",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">{children}</span>
      <span
        aria-hidden
        className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-input bg-background group-data-checked/radio-card:border-ring group-data-checked/radio-card:bg-primary"
      >
        <RadioPrimitive.Indicator
          data-slot="radio-card-indicator"
          className="size-2.5 rounded-full bg-primary-foreground"
        />
      </span>
    </RadioPrimitive.Root>
  )
}

function RadioCardTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="radio-card-title"
      className={cn("leading-tight font-bold", className)}
      {...props}
    />
  )
}

function RadioCardDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="radio-card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { RadioCardGroup, RadioCard, RadioCardTitle, RadioCardDescription }

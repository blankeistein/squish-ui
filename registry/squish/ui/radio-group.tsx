"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

import { startPress } from "@/registry/squish/ui/pressable"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-4", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  onPointerDown,
  ...props
}: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(
        "peer group/radio-group-item squish inline-grid size-7 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-input bg-card outline-none [--depth:var(--depth-sm)] [--edge:var(--input)] after:absolute after:-inset-2",
        "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
        // The chosen one stays pushed halfway in, like a latched key.
        "data-checked:squish-latched data-checked:border-primary data-checked:bg-primary data-checked:[--edge:var(--primary-edge)]",
        "aria-invalid:border-destructive aria-invalid:[--edge:var(--destructive)]",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="size-3 rounded-full bg-primary-foreground transition-[scale] duration-300 ease-(--ease-release) data-ending-style:scale-0 data-ending-style:duration-75 data-starting-style:scale-0 motion-reduce:transition-none"
      />
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }

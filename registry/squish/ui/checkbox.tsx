"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { CheckIcon, MinusIcon } from "lucide-react"

import { startPress } from "@/registry/squish/ui/pressable"

function Checkbox({
  className,
  onPointerDown,
  ...props
}: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(
        "peer group/checkbox squish inline-grid size-7 shrink-0 cursor-pointer place-items-center rounded-[min(calc(var(--radius)*0.5),0.625rem)] border-2 border-input bg-card outline-none [--depth:var(--depth-sm)] [--edge:var(--input)] after:absolute after:-inset-2",
        "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
        // Once ticked it stays pushed halfway in, like a latched key.
        "data-checked:squish-latched data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-checked:[--edge:var(--primary-edge)]",
        "data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground data-indeterminate:[--edge:var(--primary-edge)]",
        "aria-invalid:border-destructive aria-invalid:[--edge:var(--destructive)]",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-items-center transition-[scale] duration-300 ease-(--ease-release) data-ending-style:scale-0 data-ending-style:duration-75 data-starting-style:scale-0 motion-reduce:transition-none [&_svg]:size-4.5 [&_svg]:stroke-[3.75]"
      >
        <CheckIcon className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon className="hidden group-data-indeterminate/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

"use client"

import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { cva, type VariantProps } from "class-variance-authority"
import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/registry/squish/ui/button"

const inputVariants = cva(
  "min-w-0 flex-1 rounded-(--radius) border-2 border-input bg-card text-center font-extrabold text-card-foreground tabular-nums shadow-[inset_0_3px_0_var(--muted)] outline-hidden transition-[border-color] focus-visible:border-primary focus-visible:outline-3 focus-visible:outline-ring/40 focus-visible:outline-solid disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive/40 data-invalid:border-destructive",
  {
    variants: {
      size: {
        sm: "h-9 px-2 text-base",
        default: "h-12 px-3 text-xl",
        lg: "h-14 px-4 text-2xl",
      },
    },
    defaultVariants: { size: "default" },
  }
)

const KEY = { sm: "icon-sm", default: "icon", lg: "icon-lg" } as const

/**
 * A number with a key on either side. Hold a key to go faster. Name it with a
 * label for its `id`, or with `aria-label`.
 */
function NumberField({
  className,
  size = "default",
  variant = "default",
  placeholder,
  decreaseLabel = "Decrease",
  increaseLabel = "Increase",
  onValueChange,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  "aria-invalid": ariaInvalid,
  ...props
}: NumberFieldPrimitive.Root.Props &
  VariantProps<typeof inputVariants> & {
    /** The look of the two keys, as in Button. */
    variant?: React.ComponentProps<typeof Button>["variant"]
    placeholder?: string
    decreaseLabel?: string
    increaseLabel?: string
  }) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const key = KEY[size ?? "default"]

  /** The number hops the way it goes. */
  function hop(up: boolean) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    inputRef.current?.animate(
      [
        { paddingBlock: up ? "0 0.5em" : "0.5em 0", easing: "ease-out" },
        { paddingBlock: up ? "0.14em 0" : "0 0.14em", offset: 0.55, easing: "ease-in-out" },
        { paddingBlock: "0 0" },
      ],
      { duration: 240 }
    )
  }

  return (
    <NumberFieldPrimitive.Root
      data-slot="number-field"
      className={cn("w-50", size === "sm" && "w-38", size === "lg" && "w-60", className)}
      onValueChange={(value, details) => {
        onValueChange?.(value, details)
        if (details.isCanceled) return
        if (details.reason === "increment-press") hop(true)
        else if (details.reason === "decrement-press") hop(false)
        else if (details.reason === "keyboard") hop(details.direction === 1)
      }}
      {...props}
    >
      <NumberFieldPrimitive.Group
        data-slot="number-field-group"
        // The keys stand on their edge, level with the bottom of the field.
        className="flex items-center gap-2"
      >
        <NumberFieldPrimitive.Decrement
          aria-label={decreaseLabel}
          render={<Button variant={variant} size={key} />}
        >
          <MinusIcon className="stroke-[3.5]!" />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          ref={inputRef}
          data-slot="number-field-input"
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid}
          className={cn(inputVariants({ size }))}
        />
        <NumberFieldPrimitive.Increment
          aria-label={increaseLabel}
          render={<Button variant={variant} size={key} />}
        >
          <PlusIcon className="stroke-[3.5]!" />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberField }

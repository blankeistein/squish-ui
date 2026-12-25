"use client"

import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

/**
 * Pass a number for one thumb, or an array for a range. Name a single slider
 * with `aria-label`, and each thumb of a range with `getAriaLabel`.
 */
function Slider<Value extends number | readonly number[]>({
  className,
  defaultValue,
  value,
  getAriaLabel,
  getAriaValueText,
  "aria-label": ariaLabel,
  ...props
}: SliderPrimitive.Root.Props<Value> &
  Pick<SliderPrimitive.Thumb.Props, "getAriaLabel" | "getAriaValueText">) {
  const current = value ?? defaultValue
  const count = Array.isArray(current) ? current.length : 1

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      thumbAlignment="edge"
      aria-label={count > 1 ? ariaLabel : undefined}
      className={cn(
        "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="flex cursor-pointer touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[orientation=horizontal]:h-12 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-12 data-[orientation=vertical]:flex-col"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow rounded-full bg-secondary shadow-[inset_0_3px_0_var(--secondary-edge)] data-[orientation=horizontal]:h-4 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-4"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="rounded-full bg-primary data-[orientation=horizontal]:h-full data-[orientation=horizontal]:shadow-[inset_0_-4px_0_var(--primary-edge)] data-[orientation=vertical]:w-full data-[orientation=vertical]:shadow-[inset_-4px_0_0_var(--primary-edge)]"
          />
          {Array.from({ length: count }, (_, index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={index}
              data-slot="slider-thumb"
              aria-label={count === 1 ? ariaLabel : undefined}
              getAriaLabel={getAriaLabel}
              getAriaValueText={getAriaValueText}
              // The ::after makes the target bigger than the key itself.
              className="group/slider-thumb h-7 w-8 rounded-[min(calc(var(--radius)*0.6),0.875rem)] after:absolute after:-inset-2 has-[:focus-visible]:z-10"
            >
              {/* The key stands above the track at rest, and sits level with it
                  while you drag. It is a separate layer because Base UI already
                  uses translate to position the thumb. */}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-0 -translate-y-(--depth) rounded-[inherit] border-2 border-primary bg-white shadow-[0_var(--depth)_0_var(--primary-edge)]",
                  "transition-[translate,scale,box-shadow] duration-[340ms] ease-(--ease-release) motion-reduce:transition-none",
                  "group-data-dragging/slider-thumb:group-has-[:focus]/slider-thumb:translate-y-0 group-data-dragging/slider-thumb:group-has-[:focus]/slider-thumb:scale-x-105 group-data-dragging/slider-thumb:group-has-[:focus]/slider-thumb:scale-y-95 group-data-dragging/slider-thumb:group-has-[:focus]/slider-thumb:shadow-[0_0_0_var(--primary-edge)] group-data-dragging/slider-thumb:group-has-[:focus]/slider-thumb:transition-none motion-reduce:scale-100!",
                  "group-has-[:focus-visible]/slider-thumb:outline-3 group-has-[:focus-visible]/slider-thumb:outline-offset-[calc(var(--depth)+2px)] group-has-[:focus-visible]/slider-thumb:outline-ring group-has-[:focus-visible]/slider-thumb:outline-solid"
                )}
              />
            </SliderPrimitive.Thumb>
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }

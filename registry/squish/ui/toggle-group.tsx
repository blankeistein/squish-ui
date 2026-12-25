"use client"

import * as React from "react"
import type { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Toggle, type toggleVariants } from "@/registry/squish/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants>
>({})

/** Allows one choice. Add `multiple` for several, or `spacing={0}` to join the keys. */
function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  children,
  ...props
}: Omit<ToggleGroupPrimitive.Props, "style"> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
    style?: React.CSSProperties
  }) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-joined={spacing === 0 || undefined}
      orientation={orientation}
      style={{
        // Joined keys keep a hairline, so each one still reads as its own.
        gap: spacing === 0 ? 2 : `calc(var(--spacing) * ${spacing})`,
        ...style,
      }}
      className={cn(
        "group/toggle-group flex w-fit items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  variant,
  size,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const group = React.useContext(ToggleGroupContext)

  return (
    <Toggle
      data-slot="toggle-group-item"
      variant={group.variant ?? variant}
      size={group.size ?? size}
      className={cn(
        "focus-visible:z-10",
        "group-data-joined/toggle-group:rounded-none group-data-joined/toggle-group:[--squish-x:1]",
        "group-data-joined/toggle-group:group-data-[orientation=horizontal]/toggle-group:first:rounded-s-(--radius) group-data-joined/toggle-group:group-data-[orientation=horizontal]/toggle-group:last:rounded-e-(--radius)",
        "group-data-joined/toggle-group:group-data-[orientation=vertical]/toggle-group:first:rounded-t-(--radius) group-data-joined/toggle-group:group-data-[orientation=vertical]/toggle-group:last:rounded-b-(--radius)",
        // Stacked keys need room for the edge of the one above.
        "group-data-[orientation=vertical]/toggle-group:not-last:mb-(--depth)",
        className
      )}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }

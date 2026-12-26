"use client"

import * as React from "react"
import { cn } from "cn"
import * as RechartsPrimitive from "recharts"
import type { TooltipValueType } from "recharts"

const THEMES = { light: "", dark: ".dark" } as const

/** Names every series and gives it a colour, which you then use as `var(--color-<key>)`. */
export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
>

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }
  return context
}

const INITIAL_DIMENSION = { width: 320, height: 200 }

/** Holds one Recharts chart and fills the width it gets. */
function ChartContainer({
  id,
  className,
  children,
  config,
  initialDimension = INITIAL_DIMENSION,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
  initialDimension?: { width: number; height: number }
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id ?? uniqueId.replace(/[^\w-]/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video min-h-56 w-full justify-center text-sm font-medium select-none",
          // Recharts puts its grey inline. Your own `fill-` class on a text still wins.
          "[&_.recharts-text:not([class*='fill-'],[class*='axis-tick-value'])]:fill-foreground! [&_[class*='axis-tick-value']:not([class*='fill-'])]:fill-muted-foreground! [&_.recharts-label-list_text]:font-bold",
          "[&_.recharts-cartesian-grid_line]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-reference-line_[stroke='#ccc']]:stroke-muted-foreground",
          // What lights up below the pointer.
          "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-input [&_.recharts-curve.recharts-tooltip-cursor]:stroke-2 [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-secondary/60 [&_.recharts-rectangle.recharts-tooltip-cursor]:stroke-none [&_.recharts-radial-bar-background-sector]:fill-muted",
          "[&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:rounded-[calc(var(--radius)*0.6)] [&_.recharts-surface]:outline-hidden [&_.recharts-surface:focus-visible]:outline-3 [&_.recharts-surface:focus-visible]:outline-offset-2 [&_.recharts-surface:focus-visible]:outline-ring [&_.recharts-surface:focus-visible]:outline-solid",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        {/* Recharts makes a random id, which Next.js wants to wait for when it prerenders. */}
        <React.Suspense fallback={null}>
          <RechartsPrimitive.ResponsiveContainer
            initialDimension={initialDimension}
          >
            {children}
          </RechartsPrimitive.ResponsiveContainer>
        </React.Suspense>
      </div>
    </ChartContext.Provider>
  )
}

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const colours = Object.entries(config).filter(
    ([, item]) => item.theme ?? item.color
  )
  if (!colours.length) return null

  const css = Object.entries(THEMES).map(([theme, prefix]) => {
    const lines = colours.flatMap(([key, item]) => {
      const colour = item.theme?.[theme as keyof typeof THEMES] ?? item.color
      return colour ? [`  --color-${key}: ${colour};`] : []
    })
    return `${prefix} [data-chart=${id}] {\n${lines.join("\n")}\n}`
  })

  return <style dangerouslySetInnerHTML={{ __html: css.join("\n") }} />
}

/** Lists the series in the order you wrote them, not by name. */
function ChartTooltip({
  ...props
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip>) {
  return <RechartsPrimitive.Tooltip itemSorter={() => 0} {...props} />
}

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    nameKey?: string
    labelKey?: string
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<
      TooltipValueType,
      number | string
    >,
    "accessibilityLayer"
  >) {
  const { config } = useChart()

  if (!active || !payload?.length) return null

  function title() {
    if (hideLabel || !payload?.length) return null
    const [item] = payload
    const key = `${labelKey ?? item.dataKey ?? item.name ?? "value"}`
    const text =
      !labelKey && typeof label === "string"
        ? (config[label]?.label ?? label)
        : configOf(config, item, key)?.label
    const shown = labelFormatter ? labelFormatter(text, payload) : text
    return shown ? (
      <div className={cn("font-bold", labelClassName)}>{shown}</div>
    ) : null
  }

  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "squish-edge grid min-w-36 items-start gap-1.5 rounded-[calc(var(--radius)*0.8)] border-2 border-border bg-popover px-3.5 py-2.5 text-sm text-popover-foreground [--depth:var(--depth-sm)] [--edge:var(--card-edge)]",
        className
      )}
    >
      {title()}
      <div className="grid gap-1">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) => {
            const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`
            const itemConfig = configOf(config, item, key)
            const colour = color ?? item.payload?.fill ?? item.color

            if (formatter && item.value !== undefined && item.name) {
              return (
                <div key={index} className="flex items-center gap-2">
                  {formatter(item.value, item.name, item, index, payload)}
                </div>
              )
            }
            return (
              <div key={index} className="flex items-center gap-2">
                {itemConfig?.icon ? (
                  <span className="text-muted-foreground [&>svg]:size-4 [&>svg]:stroke-[2.75]">
                    <itemConfig.icon />
                  </span>
                ) : (
                  !hideIndicator && (
                    <Swatch indicator={indicator} colour={colour} />
                  )
                )}
                <span className="text-muted-foreground">
                  {itemConfig?.label ?? item.name}
                </span>
                {item.value != null && (
                  <span className="ms-auto ps-4 font-bold tabular-nums">
                    {typeof item.value === "number"
                      ? item.value.toLocaleString()
                      : String(item.value)}
                  </span>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

function Swatch({
  indicator = "dot",
  colour,
}: {
  indicator?: "line" | "dot" | "dashed"
  colour?: string
}) {
  return (
    <span
      className={cn(
        "shrink-0 border-(--swatch)",
        indicator === "dot" && "size-3 rounded-full bg-(--swatch)",
        indicator === "line" && "h-4 w-1.5 rounded-full bg-(--swatch)",
        indicator === "dashed" && "h-4 border-s-3 border-dashed"
      )}
      style={{ "--swatch": colour } as React.CSSProperties}
    />
  )
}

function ChartLegend({
  ...props
}: React.ComponentProps<typeof RechartsPrimitive.Legend>) {
  return <RechartsPrimitive.Legend itemSorter={null} {...props} />
}

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
}: React.ComponentProps<"div"> & {
  hideIcon?: boolean
  nameKey?: string
} & RechartsPrimitive.DefaultLegendContentProps) {
  const { config } = useChart()

  if (!payload?.length) return null

  return (
    <div
      data-slot="chart-legend"
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm font-bold text-foreground",
        verticalAlign === "top" ? "pb-4" : "pt-4",
        className
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? "value"}`
          const itemConfig = configOf(config, item, key)

          return (
            <div key={index} className="flex items-center gap-2">
              {itemConfig?.icon && !hideIcon ? (
                <span className="text-muted-foreground [&>svg]:size-4 [&>svg]:stroke-[2.75]">
                  <itemConfig.icon />
                </span>
              ) : (
                <Swatch colour={item.color} />
              )}
              {itemConfig?.label}
            </div>
          )
        })}
    </div>
  )
}

/** Finds the config of a series, or of the category a data row belongs to. */
function configOf(config: ChartConfig, item: unknown, key: string) {
  const isObject = (v: unknown): v is Record<string, unknown> =>
    typeof v === "object" && v !== null
  if (!isObject(item)) return undefined
  const row = isObject(item.payload) ? item.payload : {}
  const name = [item[key], row[key]].find((v) => typeof v === "string")
  return (typeof name === "string" && config[name]) || config[key]
}

export {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
}

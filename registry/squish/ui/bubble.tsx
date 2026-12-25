"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { startPress } from "@/registry/squish/ui/pressable"

/** Several bubbles in a row from one person. Only the last one gets a corner. */
function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn(
        "group/bubble-group flex w-full min-w-0 flex-col gap-1.5",
        className
      )}
      {...props}
    />
  )
}

const bubbleVariants = cva(
  [
    "group/bubble relative flex w-fit max-w-[85%] min-w-0 flex-col group-data-[align=end]/message:self-end data-[align=end]:self-end has-[>[data-slot=bubble-reactions][data-side=bottom]]:mb-5 has-[>[data-slot=bubble-reactions][data-side=top]]:mt-5",
    // The corner next to whoever is talking is sharper.
    "[--round:min(calc(var(--radius)*1.2),1.6rem)] [--start:calc(var(--radius)*0.3)] [--end:var(--round)]",
    "group-data-[align=end]/message:[--end:calc(var(--radius)*0.3)] group-data-[align=end]/message:[--start:var(--round)] data-[align=end]:[--end:calc(var(--radius)*0.3)] data-[align=end]:[--start:var(--round)]",
    // In a group, only the last bubble has it.
    "[[data-slot=bubble-group]>&:not(:last-child)]:[--end:var(--round)]! [[data-slot=bubble-group]>&:not(:last-child)]:[--start:var(--round)]!",
    "[[data-slot=message-group]>:not(:last-child)_&]:[--end:var(--round)]! [[data-slot=message-group]>:not(:last-child)_&]:[--start:var(--round)]!",
  ],
  {
    variants: {
      variant: {
        // Your colour at a fixed lightness, bright with dark text in both modes.
        default:
          "[--bubble-line:transparent] [--bubble:oklch(from_var(--primary)_0.88_calc(c*0.65)_h)] [--bubble-text:oklch(from_var(--primary)_0.26_calc(c*0.3)_h)] dark:[--bubble:oklch(from_var(--primary)_0.84_calc(c*0.8)_h)]",
        secondary: "[--bubble-line:transparent] [--bubble:var(--secondary)]",
        muted: "[--bubble-line:transparent] [--bubble:var(--muted)]",
        tinted:
          "[--bubble-line:transparent] [--bubble:oklch(from_var(--primary)_0.94_calc(c*0.35)_h)] dark:[--bubble:oklch(from_var(--primary)_0.33_calc(c*0.3)_h)]",
        outline:
          "[--bubble-edge:var(--border)] [--bubble-line:var(--border)] [--bubble:var(--card)]",
        ghost: "max-w-full [--bubble-line:transparent] [--bubble:transparent]",
        destructive:
          "[--bubble-line:var(--destructive)] [--bubble:oklch(from_var(--destructive)_0.94_calc(c*0.2)_h)] dark:[--bubble:oklch(from_var(--destructive)_0.3_calc(c*0.4)_h)]",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    /** Inside a Message, the bubble follows its side by itself. */
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

/** Pass `render` with a button or a link to turn it into a key. */
function BubbleContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        onPointerDown: render ? startPress : undefined,
        className: cn(
          "w-fit max-w-full min-w-0 rounded-(--round) rounded-es-(--start) rounded-ee-(--end) border-2 border-(--bubble-line) bg-(--bubble) px-4 py-2.5 text-start text-base leading-relaxed font-medium wrap-break-word text-(--bubble-text,var(--foreground)) outline-none group-data-[align=end]/bubble:self-end group-data-[align=end]/message:self-end [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4",
          "group-data-[variant=ghost]/bubble:rounded-none group-data-[variant=ghost]/bubble:border-0 group-data-[variant=ghost]/bubble:p-0",
          // A bubble you can press has an edge, like any other key.
          "[--edge:var(--bubble-edge,color-mix(in_oklab,var(--bubble)_82%,black))] [--squish-x:1.01] [a]:rounded-(--round)! [button]:rounded-(--round)! [a]:cursor-pointer [a]:squish [a]:font-bold [a]:hover:brightness-97 [button]:cursor-pointer [button]:squish [button]:font-bold [button]:hover:brightness-97",
          "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "bubble-content", press: render ? "" : undefined },
  })
}

/** A small pill over the edge of the bubble. */
function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(
        "absolute z-10 flex h-7 w-fit items-center justify-center gap-1 rounded-full border-2 border-border bg-card px-2 text-sm leading-none font-bold text-card-foreground tabular-nums data-[align=end]:end-3 data-[align=start]:start-3 data-[side=bottom]:-bottom-4.5 data-[side=top]:-top-4.5",
        "[&_button]:-mx-1 [&_button]:h-full [&_button]:cursor-pointer [&_button]:rounded-full [&_button]:px-1.5 [&_button:hover]:bg-accent [&_button:focus-visible]:outline-3 [&_button:focus-visible]:outline-ring",
        className
      )}
      {...props}
    />
  )
}

export { Bubble, BubbleContent, BubbleGroup, BubbleReactions }

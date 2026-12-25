"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Separator } from "@/registry/squish/ui/separator"

const buttonGroupVariants = cva(
  [
    // Joined keys drop straight down, so they never push into each other.
    "flex w-fit items-stretch [--squish-x:1] *:focus-visible:z-10",
    "[&>[data-slot=input-group]]:flex-1 [&>input]:flex-1",
    // Groups inside a group stand apart.
    "has-[>[data-slot=button-group]]:gap-3",
  ],
  {
    variants: {
      orientation: {
        // A hairline between filled keys. Outlined ones share a border.
        horizontal: [
          "gap-0.5 [&>[data-slot]:has(~[data-slot])]:rounded-r-none [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-variant=outline]+[data-variant=outline]]:-ml-1",
          // Flat parts reach down to the edge of the keys beside them.
          "has-[>.squish]:[&>:is(input,[data-slot=input-group],[data-slot=button-group-text])]:-mb-(--depth) has-[>.squish]:[&>:is(input,[data-slot=input-group],[data-slot=button-group-text])]:h-auto has-[>.squish]:[&>:is(input,[data-slot=input-group],[data-slot=button-group-text])]:pb-(--depth)",
        ],
        // Stacked keys need room for the edge of the one above.
        vertical:
          "flex-col gap-(--depth) [&>[data-slot]:has(~[data-slot])]:rounded-b-none [&>[data-slot]~[data-slot]]:rounded-t-none",
      },
    },
    defaultVariants: { orientation: "horizontal" },
  }
)

/** Give it an `aria-label` that says what the buttons have in common. */
function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

/** Flat, since you cannot press it. */
function ButtonGroupText({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center gap-2 rounded-(--radius) border-2 border-border bg-muted px-4 text-base font-bold whitespace-nowrap text-muted-foreground [&_.lucide]:stroke-[2.75] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "button-group-text" },
  })
}

/** Colours the hairline between two keys. */
function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "rounded-none data-[orientation=horizontal]:w-auto data-[orientation=vertical]:-mx-0.5",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}

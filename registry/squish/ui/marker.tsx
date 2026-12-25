import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const markerVariants = cva(
  "group/marker relative flex min-h-6 w-full items-center gap-2.5 text-start text-sm font-bold text-muted-foreground [&_.lucide]:stroke-[2.75] [&_svg:not([class*='size-'])]:size-5 [a]:cursor-pointer [a]:rounded-md [a]:underline-offset-4 [a]:hover:text-foreground [a]:hover:underline [a]:focus-visible:outline-3 [a]:focus-visible:outline-offset-4 [a]:focus-visible:outline-ring [button]:cursor-pointer [button]:rounded-md [button]:hover:text-foreground [button]:focus-visible:outline-3 [button]:focus-visible:outline-offset-4 [button]:focus-visible:outline-ring",
  {
    variants: {
      variant: {
        default: "",
        separator:
          "justify-center before:h-0.5 before:min-w-4 before:flex-1 before:rounded-full before:bg-border after:h-0.5 after:min-w-4 after:flex-1 after:rounded-full after:bg-border",
        border: "border-b-2 border-border pb-2.5",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** A note between messages. Use `role="status"` for something still going on. */
function Marker({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn(markerVariants({ variant, className })) },
      props
    ),
    render,
    state: { slot: "marker", variant },
  })
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:text-center [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerContent, MarkerIcon, markerVariants }

import * as React from "react"
import { cn } from "cn"

/** Keeps its shape at any width. A picture or a video inside fills it. */
function AspectRatio({
  ratio,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ "--ratio": ratio, ...style } as React.CSSProperties}
      className={cn(
        "relative aspect-(--ratio) w-full overflow-hidden rounded-(--radius) [&>:is(img,video,iframe)]:size-full [&>:is(img,video,iframe)]:object-cover",
        className
      )}
      {...props}
    />
  )
}

export { AspectRatio }

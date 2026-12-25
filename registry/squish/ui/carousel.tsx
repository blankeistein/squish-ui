"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { cn } from "cn"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"

type CarouselApi = UseEmblaCarouselType[1]
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugin = Parameters<typeof useEmblaCarousel>[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: UseEmblaCarouselType[0]
  api: CarouselApi
  orientation: "horizontal" | "vertical"
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  /** The slide, or group of slides, in view. */
  selected: number
  count: number
}

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }
  return context
}

const START = {
  selected: 0,
  count: 0,
  canScrollPrev: false,
  canScrollNext: false,
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const direction = useDirection()
  const rtl = (opts?.direction ?? direction) === "rtl"
  const [carouselRef, api] = useEmblaCarousel(
    {
      direction,
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
      breakpoints: {
        "(prefers-reduced-motion: reduce)": { duration: 0 },
        ...opts?.breakpoints,
      },
    },
    plugins
  )
  const [state, setState] = React.useState(START)

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api])

  React.useEffect(() => {
    if (!api) return
    setApi?.(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    const update = () =>
      setState({
        selected: api.selectedScrollSnap(),
        count: api.scrollSnapList().length,
        canScrollPrev: api.canScrollPrev(),
        canScrollNext: api.canScrollNext(),
      })
    update()
    api.on("reInit", update).on("select", update)
    return () => {
      api.off("reInit", update).off("select", update)
    }
  }, [api])

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    const target = event.target as HTMLElement
    // Leaves the arrow keys to whatever uses them inside a slide, and to menus
    // opened from one. A key that is turned off blocks them for no reason.
    if (
      !event.currentTarget.contains(target) ||
      (event.defaultPrevented && !target.matches("[aria-disabled=true]")) ||
      target.closest(
        "input, textarea, select, [contenteditable], [role=slider], [role=tab], [role=radio]"
      )
    )
      return
    const [prev, next] =
      orientation === "horizontal"
        ? rtl
          ? ["ArrowRight", "ArrowLeft"]
          : ["ArrowLeft", "ArrowRight"]
        : ["ArrowUp", "ArrowDown"]
    if (event.key !== prev && event.key !== next) return
    event.preventDefault()
    if (event.key === prev) scrollPrev()
    else scrollNext()
  }

  return (
    <CarouselContext.Provider
      value={{ carouselRef, api, orientation, scrollPrev, scrollNext, ...state }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        data-orientation={orientation}
        className={cn("group/carousel relative", className)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      data-slot="carousel-content"
      // A little wider than the slides, so their edge and focus ring stay whole.
      className="-m-1.5 cursor-grab overflow-hidden p-1.5 pb-[calc(var(--depth)+6px)] active:cursor-grabbing"
    >
      <div
        className={cn(
          "flex",
          orientation === "horizontal"
            ? "-ms-4 touch-pan-y touch-pinch-zoom"
            : "-mt-4 touch-pan-x touch-pinch-zoom flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

/** Use `basis-1/2` or another basis to show several at once. */
function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "ps-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
}

/** A row below the slides for the keys and dots. */
function CarouselControls({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="carousel-controls"
      className={cn("mt-4 flex items-center justify-center gap-4", className)}
      {...props}
    />
  )
}

function CarouselPrevious({
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      aria-label="Previous slide"
      variant={variant}
      size={size}
      disabled={!canScrollPrev}
      // Keeps the focus at the last slide, so the arrow keys still work.
      focusableWhenDisabled
      onClick={scrollPrev}
      {...props}
    >
      <ChevronLeftIcon
        className={orientation === "vertical" ? "rotate-90" : "rtl:rotate-180"}
      />
    </Button>
  )
}

function CarouselNext({
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      aria-label="Next slide"
      variant={variant}
      size={size}
      disabled={!canScrollNext}
      focusableWhenDisabled
      onClick={scrollNext}
      {...props}
    >
      <ChevronRightIcon
        className={orientation === "vertical" ? "rotate-90" : "rtl:rotate-180"}
      />
    </Button>
  )
}

/** One dot per stop. The current one stretches. */
function CarouselDots({
  className,
  label = (slide) => `Go to slide ${slide}`,
  ...props
}: React.ComponentProps<"div"> & { label?: (slide: number) => string }) {
  const { api, selected, count } = useCarousel()

  return (
    <div
      data-slot="carousel-dots"
      className={cn("flex min-h-8 flex-wrap items-center justify-center", className)}
      {...props}
    >
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={label(i + 1)}
          aria-current={i === selected || undefined}
          onClick={() => api?.scrollTo(i)}
          className="group/dot grid h-8 min-w-6 cursor-pointer touch-manipulation place-items-center rounded-full px-1 outline-none focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring"
        >
          <span className="h-3 w-3 rounded-full bg-input transition-[width,background-color] duration-300 ease-(--ease-squish) group-hover/dot:bg-muted-foreground group-aria-current/dot:w-8 group-aria-current/dot:bg-primary motion-reduce:transition-none" />
        </button>
      ))}
    </div>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
}

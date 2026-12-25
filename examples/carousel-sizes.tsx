import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/squish/ui/carousel"
import { Card } from "@/registry/squish/ui/card"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const weather = ["☀️", "🌤️", "🌧️", "⛈️", "🌤️", "☀️", "☀️"]
const degrees = [21, 19, 14, 13, 18, 23, 24]

export default function Example() {
  return (
    <Carousel
      aria-label="Weather this week"
      opts={{ align: "start", slidesToScroll: "auto" }}
      className="w-full max-w-lg"
    >
      <CarouselContent>
        {days.map((day, i) => (
          <CarouselItem key={day} className="basis-2/5 sm:basis-1/4">
            <Card className="items-center gap-1 py-4 font-bold">
              {day}
              <span aria-hidden className="text-4xl">{weather[i]}</span>
              <span className="text-muted-foreground">{degrees[i]}°</span>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls className="justify-end">
        <CarouselPrevious size="icon-sm" />
        <CarouselNext size="icon-sm" />
      </CarouselControls>
    </Carousel>
  )
}

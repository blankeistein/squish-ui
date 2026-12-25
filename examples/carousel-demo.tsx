import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/squish/ui/carousel"
import { Card, CardDescription, CardTitle } from "@/registry/squish/ui/card"

const cakes = [
  { name: "Lemon tart", text: "Sharp, with a burnt top", emoji: "🍋", fill: "bg-primary" },
  { name: "Blueberry muffin", text: "Still warm at nine", emoji: "🫐", fill: "bg-pop" },
  { name: "Carrot cake", text: "Two layers, one carrot each", emoji: "🥕", fill: "bg-success" },
  { name: "Cherry pie", text: "Only in June", emoji: "🍒", fill: "bg-destructive" },
]

export default function Example() {
  return (
    <Carousel aria-label="Cakes this week" className="w-full max-w-sm">
      <CarouselContent>
        {cakes.map((cake) => (
          <CarouselItem key={cake.name}>
            <Card className="gap-0 overflow-hidden py-0">
              <div aria-hidden className={`grid h-44 place-items-center text-7xl ${cake.fill}`}>
                {cake.emoji}
              </div>
              <div className="grid gap-1 p-5">
                <CardTitle>{cake.name}</CardTitle>
                <CardDescription>{cake.text}</CardDescription>
              </div>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselDots />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}

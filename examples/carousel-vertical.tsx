import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/squish/ui/carousel"
import { Card } from "@/registry/squish/ui/card"

const steps = ["Boil the water", "Add salt", "Pasta in, stir once", "Wait nine minutes", "Drain and eat"]

export default function Example() {
  return (
    <Carousel
      aria-label="Recipe"
      orientation="vertical"
      opts={{ align: "start" }}
      className="flex w-full max-w-sm items-center gap-5"
    >
      <div className="min-w-0 flex-1">
        <CarouselContent className="h-52">
          {steps.map((step, i) => (
            <CarouselItem key={step} className="basis-1/2">
              <Card className="h-[calc(100%-var(--depth))] flex-row items-center gap-4 px-5 py-0 text-lg font-bold">
                <span className="text-muted-foreground tabular-nums">{i + 1}</span>
                {step}
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </div>
      <CarouselControls className="mt-0 flex-col">
        <CarouselPrevious />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}

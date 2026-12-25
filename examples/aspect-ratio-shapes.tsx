import { AspectRatio } from "@/registry/squish/ui/aspect-ratio"

const shapes = [
  { name: "3 / 4", ratio: 3 / 4, face: "bear" },
  { name: "1", ratio: 1, face: "cat" },
  { name: "4 / 3", ratio: 4 / 3, face: "frog" },
]

export default function Example() {
  return (
    <div className="grid w-full max-w-lg grid-cols-3 items-end gap-3 sm:gap-5">
      {shapes.map(({ name, ratio, face }) => (
        <figure key={name} className="grid gap-2 text-center">
          <AspectRatio ratio={ratio}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/faces/${face}.svg`} alt="" loading="lazy" />
          </AspectRatio>
          <figcaption className="text-sm font-bold text-muted-foreground">{name}</figcaption>
        </figure>
      ))}
    </div>
  )
}

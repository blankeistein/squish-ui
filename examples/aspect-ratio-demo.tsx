import { PlayIcon } from "lucide-react"

import { AspectRatio } from "@/registry/squish/ui/aspect-ratio"
import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <AspectRatio ratio={16 / 9} className="max-w-md">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/faces/frog.svg" alt="A smiling frog" loading="lazy" />
      <Button size="icon" variant="outline" aria-label="Play" className="absolute bottom-5 left-4">
        <PlayIcon />
      </Button>
    </AspectRatio>
  )
}

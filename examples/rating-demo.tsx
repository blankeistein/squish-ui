"use client"

import * as React from "react"

import { Label } from "@/registry/squish/ui/label"
import { Rating } from "@/registry/squish/ui/rating"

const WORDS = ["Tap a star", "Oh no", "Not great", "It was okay", "Really good", "Best pie ever!"]

export default function Example() {
  const [stars, setStars] = React.useState(0)

  return (
    <div className="flex flex-col items-center gap-3">
      <Label htmlFor="pie">How was the pie?</Label>
      <Rating
        id="pie"
        value={stars}
        onValueChange={setStars}
        getValueText={(value, max) => `${value} of ${max} stars, ${WORDS[value]}`}
      />
      <p className="font-bold text-muted-foreground">{WORDS[stars]}</p>
    </div>
  )
}

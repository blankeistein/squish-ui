"use client"

import * as React from "react"
import { StarIcon } from "lucide-react"

import { ColorPicker } from "@/registry/squish/ui/color-picker"

export default function Example() {
  const [color, setColor] = React.useState("#ff6b2c")

  return (
    <div className="flex items-center gap-5">
      <ColorPicker
        variant="swatch"
        aria-label="Colour of the star"
        title="Colour of the star"
        value={color}
        onValueChange={setColor}
      />
      <StarIcon
        className="size-20 stroke-[2.25] [stroke-linejoin:round]"
        style={{ fill: color, color }}
      />
    </div>
  )
}

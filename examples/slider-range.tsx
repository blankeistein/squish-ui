"use client"

import { Slider } from "@/registry/squish/ui/slider"

export default function Example() {
  return (
    <Slider
      defaultValue={[20, 70]}
      aria-label="Price range"
      getAriaLabel={(index) => (index === 0 ? "Lowest price" : "Highest price")}
      className="max-w-sm"
    />
  )
}

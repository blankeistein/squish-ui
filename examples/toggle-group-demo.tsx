import { CloudIcon, CloudRainIcon, SunIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/registry/squish/ui/toggle-group"

export default function Example() {
  return (
    <ToggleGroup defaultValue={["sunny"]} aria-label="Weather">
      <ToggleGroupItem value="sunny" aria-label="Sunny">
        <SunIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="cloudy" aria-label="Cloudy">
        <CloudIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="rainy" aria-label="Rainy">
        <CloudRainIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

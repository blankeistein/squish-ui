import { BikeIcon, CarIcon, TrainFrontIcon } from "lucide-react"

import {
  RadioCard,
  RadioCardDescription,
  RadioCardGroup,
  RadioCardIcon,
  RadioCardTitle,
} from "@/registry/squish/ui/radio-card"

export default function Example() {
  return (
    <RadioCardGroup defaultValue="train" aria-label="Way to travel" className="w-full max-w-sm">
      <RadioCard value="train">
        <RadioCardIcon>
          <TrainFrontIcon />
        </RadioCardIcon>
        <RadioCardTitle>Train</RadioCardTitle>
        <RadioCardDescription>2 hours, with a table to work at</RadioCardDescription>
      </RadioCard>
      <RadioCard value="car">
        <RadioCardIcon>
          <CarIcon />
        </RadioCardIcon>
        <RadioCardTitle>Car</RadioCardTitle>
        <RadioCardDescription>3 hours, through the hills</RadioCardDescription>
      </RadioCard>
      <RadioCard value="bike">
        <RadioCardIcon>
          <BikeIcon />
        </RadioCardIcon>
        <RadioCardTitle>Bike</RadioCardTitle>
      </RadioCard>
    </RadioCardGroup>
  )
}

import {
  RadioCard,
  RadioCardGroup,
  RadioCardTitle,
} from "@/registry/squish/ui/radio-card"

export default function Example() {
  return (
    <RadioCardGroup
      defaultValue="week"
      aria-label="Delivery"
      className="w-full max-w-xl sm:grid-cols-3"
    >
      <RadioCard value="day">
        <RadioCardTitle>Daily</RadioCardTitle>
      </RadioCard>
      <RadioCard value="week">
        <RadioCardTitle>Weekly</RadioCardTitle>
      </RadioCard>
      <RadioCard value="month">
        <RadioCardTitle>Monthly</RadioCardTitle>
      </RadioCard>
    </RadioCardGroup>
  )
}

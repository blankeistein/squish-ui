import {
  RadioCard,
  RadioCardDescription,
  RadioCardGroup,
  RadioCardTitle,
} from "@/registry/squish/ui/radio-card"

export default function Example() {
  return (
    <RadioCardGroup defaultValue="medium" aria-label="Cup size" className="w-full max-w-sm">
      <RadioCard value="small">
        <RadioCardTitle>Small</RadioCardTitle>
        <RadioCardDescription>240 ml, $3.20</RadioCardDescription>
      </RadioCard>
      <RadioCard value="medium">
        <RadioCardTitle>Medium</RadioCardTitle>
        <RadioCardDescription>350 ml, $3.90</RadioCardDescription>
      </RadioCard>
      <RadioCard value="large" disabled>
        <RadioCardTitle>Large</RadioCardTitle>
        <RadioCardDescription>Sold out today</RadioCardDescription>
      </RadioCard>
    </RadioCardGroup>
  )
}

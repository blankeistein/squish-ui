import {
  Stepper,
  StepperDescription,
  StepperItem,
  StepperTitle,
} from "@/registry/squish/ui/stepper"

export default function Example() {
  return (
    <Stepper value={3} orientation="vertical" aria-label="Where your pie is" className="max-w-xs">
      <StepperItem step={1}>
        <StepperTitle>We have your order</StepperTitle>
        <StepperDescription>Today at 14:05</StepperDescription>
      </StepperItem>
      <StepperItem step={2}>
        <StepperTitle>In the oven</StepperTitle>
        <StepperDescription>Baked for 45 minutes</StepperDescription>
      </StepperItem>
      <StepperItem step={3}>
        <StepperTitle>On its way</StepperTitle>
        <StepperDescription>Sam is ten minutes from your door.</StepperDescription>
      </StepperItem>
      <StepperItem step={4}>
        <StepperTitle>Delivered</StepperTitle>
      </StepperItem>
    </Stepper>
  )
}

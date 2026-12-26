"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import { Stepper, StepperItem, StepperTitle } from "@/registry/squish/ui/stepper"

const STEPS = ["Choose a pie", "Address", "Pay"]

export default function Example() {
  const [step, setStep] = React.useState(2)
  const done = step > STEPS.length

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <Stepper value={step} onValueChange={setStep} aria-label="Your order">
        {STEPS.map((title, index) => (
          <StepperItem key={title} step={index + 1}>
            <StepperTitle>{title}</StepperTitle>
          </StepperItem>
        ))}
      </Stepper>
      <Button onClick={() => setStep(done ? 1 : step + 1)}>
        {done ? "Order another" : step === STEPS.length ? "Pay" : "Next"}
      </Button>
    </div>
  )
}

"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/squish/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/registry/squish/ui/input-otp"

const right = "2468"

export default function Example() {
  const [code, setCode] = React.useState("")
  const wrong = code.length === right.length && code !== right

  return (
    <Field className="w-fit" data-invalid={wrong || undefined}>
      <FieldLabel htmlFor="pin">Your PIN</FieldLabel>
      <InputOTP id="pin" maxLength={4} value={code} onValueChange={setCode}>
        <InputOTPGroup>
          {Array.from(right, (_, index) => (
            <InputOTPSlot key={index} index={index} aria-invalid={wrong || undefined} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      {wrong ? (
        <FieldError>That is not it. Try 2468.</FieldError>
      ) : (
        <FieldDescription>{code === right ? "Correct, come on in." : "Try 2468."}</FieldDescription>
      )}
    </Field>
  )
}

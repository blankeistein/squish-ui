"use client"

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/registry/squish/ui/input-otp"

export default function Example() {
  return (
    <InputOTP
      maxLength={5}
      validationType="alphanumeric"
      normalizeValue={(value) => value.toUpperCase()}
      defaultValue="CAT"
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} aria-label="Room code, character 1 of 5" />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
      </InputOTPGroup>
    </InputOTP>
  )
}

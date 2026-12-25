import { Field, FieldDescription, FieldLabel } from "@/registry/squish/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/squish/ui/input-otp"

export default function Example() {
  return (
    <Field className="w-fit">
      <FieldLabel htmlFor="code">Code from your email</FieldLabel>
      <InputOTP id="code" maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription>You can paste all six digits at once.</FieldDescription>
    </Field>
  )
}

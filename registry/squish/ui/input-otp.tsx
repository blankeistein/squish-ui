"use client"

import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { OTPField } from "@base-ui/react/otp-field"
import { cn } from "cn"

const LengthContext = React.createContext(0)

/** Its `id` goes to the first slot, so a label can point at it. */
function InputOTP({
  className,
  maxLength,
  ...props
}: Omit<OTPField.Root.Props, "length"> & {
  /** How many characters the code has. */
  maxLength: number
}) {
  return (
    <LengthContext.Provider value={maxLength}>
      {/* A code reads from left to right in every language. */}
      <DirectionProvider direction="ltr">
        <OTPField.Root
          data-slot="input-otp"
          dir="ltr"
          length={maxLength}
          className={cn(
            "flex max-w-full items-center gap-2 data-disabled:opacity-50 sm:gap-3",
            className
          )}
          {...props}
        />
      </DirectionProvider>
    </LengthContext.Provider>
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex min-w-0 items-center gap-1 sm:gap-2", className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: OTPField.Input.Props & {
  index: number
}) {
  const length = React.useContext(LengthContext)

  return (
    <OTPField.Input
      data-slot="input-otp-slot"
      aria-label={index === 0 ? undefined : `Character ${index + 1} of ${length}`}
      className={cn(
        // On phones the width follows the screen, so six slots still fit.
        "h-14 w-[min(3rem,11vw)] min-w-0 sm:h-16 sm:w-14 rounded-[calc(var(--radius)*0.9)] border-2 border-input bg-card text-center text-2xl font-extrabold sm:text-3xl text-card-foreground caret-primary shadow-[inset_0_3px_0_var(--muted)] outline-none",
        // The slot you are in hops up a little.
        "transition-[scale,border-color] duration-300 ease-(--ease-squish) focus-visible:z-10 focus-visible:scale-107 motion-reduce:scale-100 motion-reduce:transition-none",
        "focus-visible:border-primary focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-ring/40",
        "aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive/40 data-invalid:border-destructive data-invalid:focus-visible:outline-destructive/40",
        "disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      aria-hidden="true"
      className={cn("h-1 w-2.5 shrink-0 rounded-full bg-off sm:w-3.5", className)}
      {...props}
    />
  )
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot }

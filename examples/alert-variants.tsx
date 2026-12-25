import { CheckIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/registry/squish/ui/alert"

export default function Example() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Alert variant="success">
        <CheckIcon />
        <AlertTitle>Your booking is confirmed</AlertTitle>
        <AlertDescription>We sent the tickets to your email.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Your card expires this month</AlertTitle>
        <AlertDescription>Add a new one to keep your plan.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <XIcon />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>
          The bank declined the card. Try another one.
        </AlertDescription>
      </Alert>
    </div>
  )
}

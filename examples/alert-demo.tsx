import { InfoIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/registry/squish/ui/alert"

export default function Example() {
  return (
    <Alert className="max-w-lg">
      <InfoIcon />
      <AlertTitle>The pool opens at 10 tomorrow</AlertTitle>
      <AlertDescription>
        We are cleaning it in the morning. The gym keeps its usual hours.
      </AlertDescription>
    </Alert>
  )
}

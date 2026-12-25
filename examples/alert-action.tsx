import { SparklesIcon } from "lucide-react"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/registry/squish/ui/alert"
import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <Alert className="max-w-lg">
      <SparklesIcon />
      <AlertTitle>A new version is ready</AlertTitle>
      <AlertDescription>Reload to start using it.</AlertDescription>
      <AlertAction>
        <Button size="sm" variant="pop">
          Reload
        </Button>
      </AlertAction>
    </Alert>
  )
}

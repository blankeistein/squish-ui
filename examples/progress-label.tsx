import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/registry/squish/ui/progress"

export default function Example() {
  return (
    <Progress value={65} className="max-w-sm">
      <ProgressLabel>Saved so far</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}

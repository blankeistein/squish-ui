import { MoonIcon, VibrateIcon, Volume2Icon } from "lucide-react"

import { Toggle } from "@/registry/squish/ui/toggle"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-5">
      <Toggle variant="outline" defaultPressed>
        <Volume2Icon /> Sound
      </Toggle>
      <Toggle variant="outline">
        <VibrateIcon /> Vibrate
      </Toggle>
      <Toggle variant="outline" disabled>
        <MoonIcon /> Night
      </Toggle>
    </div>
  )
}

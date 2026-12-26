import { AudioPlayer } from "@/registry/squish/ui/audio-player"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <AudioPlayer size="sm" src="/sounds/kitchen-hop.mp3" title="Listen and repeat" />
      <AudioPlayer size="sm" src="/sounds/kitchen-hop.mp3" aria-label="A second sound" />
    </div>
  )
}

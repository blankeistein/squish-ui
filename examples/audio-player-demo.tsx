import { AudioPlayer } from "@/registry/squish/ui/audio-player"

export default function Example() {
  return (
    <AudioPlayer
      src="/sounds/kitchen-hop.mp3"
      title="Kitchen Hop"
      description="The Rolling Pins"
      className="max-w-sm"
    />
  )
}

"use client"

import * as React from "react"
import {
  MusicIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  RotateCcwIcon,
  RotateCwIcon,
} from "lucide-react"
import { cn } from "cn"

import { Button } from "@/registry/squish/ui/button"
import { Slider } from "@/registry/squish/ui/slider"
import { Spinner } from "@/registry/squish/ui/spinner"
import { Toggle } from "@/registry/squish/ui/toggle"

const LABELS = {
  play: "Play",
  pause: "Pause",
  back: "Back 10 seconds",
  forward: "Forward 10 seconds",
  seek: "Position",
  speed: "Speed",
  repeat: "Repeat",
  error: "This sound could not be played.",
}

/** Smaller when the player is narrow. */
const SKIP = "@max-[18rem]:h-10 @max-[18rem]:w-[calc(2.5rem+var(--depth))]"

/** Only one plays at a time. */
let playing: HTMLAudioElement | null = null

function toClock(seconds: number) {
  const whole = Math.floor(Number.isFinite(seconds) ? seconds : 0)
  const rest = String(whole % 60).padStart(2, "0")
  const minutes = Math.floor(whole / 60)
  return minutes < 60
    ? `${minutes}:${rest}`
    : `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}:${rest}`
}

/** Plays one sound. Everything an `audio` element knows can be passed along. */
function AudioPlayer({
  className,
  title,
  description,
  cover,
  size = "default",
  speeds = [1, 1.25, 1.5, 2],
  skip = 10,
  labels: ownLabels,
  loop = false,
  src,
  preload = "metadata",
  onPlay,
  onPause,
  onError,
  onTimeUpdate,
  onDurationChange,
  onWaiting,
  onPlaying,
  ref,
  "aria-label": ariaLabel = typeof title === "string" ? title : undefined,
  ...props
}: Omit<React.ComponentProps<"audio">, "title" | "controls" | "children" | "size"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** The address of a picture, or something of your own. */
  cover?: React.ReactNode
  /** `sm` is one row, with only what you need most. */
  size?: "default" | "sm"
  speeds?: number[]
  /** How many seconds the two keys next to play jump. */
  skip?: number
  labels?: Partial<typeof LABELS>
}) {
  const labels = { ...LABELS, ...ownLabels }
  const audio = React.useRef<HTMLAudioElement>(null)
  const [isPlaying, setPlaying] = React.useState(false)
  const [isWaiting, setWaiting] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const [duration, setDuration] = React.useState(0)
  const [time, setTime] = React.useState(0)
  /** Where you are dragging to. The sound jumps when you let go. */
  const [dragged, setDragged] = React.useState<number | null>(null)
  const [repeat, setRepeat] = React.useState(loop)
  const [speed, setSpeed] = React.useState(speeds[0] ?? 1)
  React.useImperativeHandle(ref, () => audio.current!, [])

  // It may know its length before React is here.
  React.useEffect(() => {
    const element = audio.current!
    if (Number.isFinite(element.duration)) setDuration(element.duration)
    if (element.error) setFailed(true)
    return () => {
      if (playing === element) playing = null
    }
  }, [])

  function seek(to: number) {
    const element = audio.current!
    element.currentTime = Math.min(Math.max(to, 0), duration || 0)
    setTime(element.currentTime)
  }
  function toggle() {
    const element = audio.current!
    if (!element.paused) return element.pause()
    if (failed) element.load()
    setFailed(false)
    // What went wrong arrives in onError as well.
    element.play().catch(() => {})
  }
  function nextSpeed() {
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length]
    audio.current!.playbackRate = next
    setSpeed(next)
  }

  const shown = dragged ?? time
  const slider = (
    <Slider
      aria-label={labels.seek}
      className="min-w-0 flex-1"
      value={Math.min(shown, duration || 1)}
      max={duration || 1}
      step={1}
      disabled={!duration}
      getAriaValueText={(_, value) => `${toClock(value)} / ${toClock(duration)}`}
      onValueChange={(value) => setDragged(value as number)}
      onValueCommitted={(value) => {
        seek(value as number)
        setDragged(null)
      }}
    />
  )
  const playKey = (
    <Button
      size={size === "sm" ? "icon" : "icon-lg"}
      aria-label={isPlaying ? labels.pause : labels.play}
      onClick={toggle}
      className={cn("rounded-full", size === "default" && "size-16 w-[calc(4rem+var(--depth))]")}
    >
      {isPlaying && isWaiting ? (
        <Spinner />
      ) : isPlaying ? (
        <PauseIcon className={cn("fill-current stroke-0!", size === "default" && "size-8")} />
      ) : (
        <PlayIcon className={cn("ms-0.5 fill-current stroke-1!", size === "default" && "size-8")} />
      )}
    </Button>
  )
  const words = (title || description) && (
    <div className="min-w-0 flex-1">
      <div data-slot="audio-player-title" className="truncate text-lg leading-snug font-extrabold">
        {title}
      </div>
      {description && (
        <div data-slot="audio-player-description" className="truncate text-sm font-bold text-muted-foreground">
          {description}
        </div>
      )}
    </div>
  )
  const clock = "text-sm font-bold text-muted-foreground tabular-nums"
  const problem = failed && (
    <p role="alert" className="text-sm font-bold text-destructive-text">
      {labels.error}
    </p>
  )

  return (
    <div
      data-slot="audio-player"
      data-size={size}
      data-playing={isPlaying ? "" : undefined}
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "squish-edge flex w-full flex-col rounded-[calc(var(--radius)*1.2)] border-2 border-border bg-card text-card-foreground [--edge:var(--card-edge)]",
        size === "sm" ? "gap-1 px-4 py-3" : "gap-4 p-5",
        className
      )}
    >
      <audio
        ref={audio}
        src={src}
        loop={repeat}
        preload={preload}
        onPlay={(event) => {
          if (playing !== event.currentTarget) playing?.pause()
          playing = event.currentTarget
          setPlaying(true)
          onPlay?.(event)
        }}
        onPause={(event) => {
          setPlaying(false)
          setWaiting(false)
          onPause?.(event)
        }}
        onWaiting={(event) => {
          setWaiting(true)
          onWaiting?.(event)
        }}
        onPlaying={(event) => {
          setWaiting(false)
          onPlaying?.(event)
        }}
        onError={(event) => {
          setFailed(true)
          setPlaying(false)
          onError?.(event)
        }}
        onDurationChange={(event) => {
          setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)
          onDurationChange?.(event)
        }}
        onTimeUpdate={(event) => {
          setTime(event.currentTarget.currentTime)
          onTimeUpdate?.(event)
        }}
        {...props}
      />
      {size === "sm" ? (
        <>
          <div className="flex items-center gap-4">
            {playKey}
            <div className="min-w-0 flex-1">
              {title && (
                <div data-slot="audio-player-title" className="truncate leading-snug font-extrabold">
                  {title}
                </div>
              )}
              <div className="flex items-center gap-3">
                {slider}
                <span className={cn(clock, "min-w-9 text-end")}>
                  {toClock(isPlaying || shown > 0 ? shown : duration)}
                </span>
              </div>
            </div>
          </div>
          {problem}
        </>
      ) : (
        <>
          <div className="flex items-center gap-4">
            <div
              data-slot="audio-player-cover"
              className="grid size-18 shrink-0 place-items-center overflow-hidden rounded-[calc(var(--radius)*0.8)] bg-pop text-pop-foreground [&_img]:size-full [&_img]:object-cover [&_svg:not([class*='size-'])]:size-9"
            >
              {typeof cover === "string" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover} alt="" />
              ) : (
                (cover ?? <MusicIcon className="stroke-[2.75]" />)
              )}
            </div>
            {words}
          </div>
          <div>
            {slider}
            <div className="flex justify-between">
              <span className={clock}>{toClock(shown)}</span>
              <span className={clock}>{toClock(duration)}</span>
            </div>
          </div>
          {problem}
          <div dir="ltr" className="@container">
            <div className="flex items-center justify-between gap-2 pb-(--depth) @max-[18rem]:gap-1">
              <Button
                variant="ghost"
                aria-label={`${labels.speed}: ${speed}×`}
                onClick={nextSpeed}
                className="w-14 min-w-0 shrink px-0 tabular-nums"
              >
                {speed}×
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className={SKIP}
                aria-label={labels.back}
                disabled={!duration}
                onClick={() => seek(time - skip)}
              >
                <SkipFace seconds={skip} Icon={RotateCcwIcon} />
              </Button>
              {playKey}
              <Button
                variant="secondary"
                size="icon"
                className={SKIP}
                aria-label={labels.forward}
                disabled={!duration}
                onClick={() => seek(time + skip)}
              >
                <SkipFace seconds={skip} Icon={RotateCwIcon} />
              </Button>
              <Toggle
                aria-label={labels.repeat}
                pressed={repeat}
                onPressedChange={setRepeat}
                className="w-14 min-w-0 shrink bg-transparent px-0 shadow-none! data-pressed:bg-transparent data-pressed:text-primary-text not-data-pressed:text-muted-foreground"
              >
                <RepeatIcon />
              </Toggle>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

/** The arrow goes round the number of seconds. */
function SkipFace({ seconds, Icon }: { seconds: number; Icon: typeof RotateCwIcon }) {
  return (
    <span className="relative grid place-items-center">
      <Icon className="size-8! stroke-2!" />
      <span className="absolute text-[0.6rem] leading-none font-black">{seconds}</span>
    </span>
  )
}

export { AudioPlayer }

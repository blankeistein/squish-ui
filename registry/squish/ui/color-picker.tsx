"use client"

import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { cn } from "cn"
import { CheckIcon, PipetteIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/squish/ui/drawer"
import { Input } from "@/registry/squish/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/squish/ui/popover"
import { Pressable, startPress } from "@/registry/squish/ui/pressable"
import { Slider } from "@/registry/squish/ui/slider"
import { useIsPhone } from "@/registry/squish/ui/use-phone"

/** Hue from 0 to 360, saturation and brightness from 0 to 1. */
type Hsv = { h: number; s: number; v: number }

type ColorPreset = string | { value: string; label: string }

const DEFAULT_PRESETS: ColorPreset[] = [
  { value: "#ffb01f", label: "Mango" },
  { value: "#e0245e", label: "Raspberry" },
  { value: "#2f6bff", label: "Blueberry" },
  { value: "#1fbf8f", label: "Mint" },
  { value: "#8b4dff", label: "Grape" },
  { value: "#ff6b2c", label: "Tangerine" },
]

const DEFAULT_LABELS = {
  saturation: "Saturation",
  brightness: "Brightness",
  hue: "Hue",
  hex: "Hex code",
  presets: "Ready-made colours",
  eyedropper: "Pick a colour from the screen",
}

/** Accepts `#rgb` and `#rrggbb`, with or without the hash. */
function readHex(text: string) {
  const raw = text.trim().replace(/^#/, "").toLowerCase()
  if (/^[0-9a-f]{3}$/.test(raw)) return "#" + raw.replace(/./g, "$&$&")
  return /^[0-9a-f]{6}$/.test(raw) ? "#" + raw : null
}

const channels = (hex: string) =>
  [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)

function toHex({ h, s, v }: Hsv) {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6
    const part = v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
    return Math.round(part * 255).toString(16).padStart(2, "0")
  }
  return `#${channel(5)}${channel(3)}${channel(1)}`
}

/** Grey has no hue and black has no saturation. Those stay what they were. */
function toHsv(hex: string, before: Hsv = { h: 0, s: 0, v: 0 }): Hsv {
  const [r, g, b] = channels(hex)
  const v = Math.max(r, g, b)
  const range = v - Math.min(r, g, b)
  if (!v) return { ...before, v }
  if (!range) return { ...before, s: 0, v }
  const sector =
    v === r ? ((g - b) / range + 6) % 6 : v === g ? (b - r) / range + 2 : (r - g) / range + 4
  return { h: sector * 60, s: range / v, v }
}

/** The side below a key of any colour. */
const keyStyle = (hex: string) =>
  ({
    backgroundColor: hex,
    "--edge": `color-mix(in oklab, ${hex} 76%, black)`,
  }) as React.CSSProperties

function isLight(hex: string) {
  const [r, g, b] = channels(hex)
  return r * 0.299 + g * 0.587 + b * 0.114 > 0.75
}

/** Half a thumb, so the thumb stays inside the colours it picks from. */
const INSET = 16

function ColorArea({
  hsv,
  onChange,
  labels,
  className,
}: {
  hsv: Hsv
  onChange: (next: Hsv) => void
  labels: typeof DEFAULT_LABELS
  className?: string
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const { h, s, v } = hsv
  const clamp = (value: number) => Math.min(1, Math.max(0, value))

  function moveTo(event: React.PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    onChange({
      h,
      s: clamp((event.clientX - box.left - INSET) / (box.width - INSET * 2)),
      v: 1 - clamp((event.clientY - box.top - INSET) / (box.height - INSET * 2)),
    })
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    delete event.currentTarget.closest<HTMLElement>("[data-slot=color-area]")?.dataset.pointer
    const step = event.shiftKey ? 0.1 : 0.01
    const [x, y] =
      { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key] ?? []
    if (x === undefined || y === undefined) return
    event.preventDefault()
    onChange({ h, s: clamp(s + x * step), v: clamp(v + y * step) })
  }

  const slider = {
    min: 0,
    max: 100,
    onKeyDown,
    className: "pointer-events-none absolute inset-0 size-full opacity-0",
  }

  return (
    <div
      data-slot="color-area"
      data-press=""
      // A drawer around it has to stay where it is.
      data-base-ui-swipe-ignore=""
      dir="ltr"
      className={cn(
        "group/color-area relative h-40 w-full cursor-crosshair touch-none rounded-(--radius) select-none [-webkit-tap-highlight-color:transparent]",
        "not-data-pointer:has-[:focus-visible]:*:data-[slot=color-area-thumb]:outline-3",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(to top, #000 ${INSET}px, transparent calc(100% - ${INSET}px)), linear-gradient(to right, #fff ${INSET}px, hsl(${h} 100% 50%) calc(100% - ${INSET}px))`,
      }}
      // Keeps the focus on the inputs below.
      onMouseDown={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        startPress(event)
        event.currentTarget.setPointerCapture(event.pointerId)
        // The outline is only for the keyboard.
        event.currentTarget.dataset.pointer = ""
        inputRef.current?.focus({ preventScroll: true })
        moveTo(event)
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event)
      }}
    >
      <span
        data-slot="color-area-thumb"
        className="pointer-events-none absolute size-8 -translate-1/2 rounded-full outline-offset-[calc(var(--depth)+2px)] outline-ring outline-solid outline-0"
        style={{
          left: `calc(${INSET}px + ${s} * (100% - ${INSET * 2}px))`,
          top: `calc(${INSET}px + ${1 - v} * (100% - ${INSET * 2}px))`,
        }}
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 -translate-y-(--depth) rounded-full border-2 border-primary bg-white p-1 shadow-[0_var(--depth)_0_var(--primary-edge)]",
            "transition-[translate,scale,box-shadow] duration-[340ms] ease-(--ease-release) motion-reduce:transition-none",
            "group-data-[press=down]/color-area:translate-y-0 group-data-[press=down]/color-area:shadow-[0_0_0_var(--primary-edge)] group-data-[press=down]/color-area:transition-none"
          )}
        >
          <span className="block size-full rounded-full" style={{ backgroundColor: toHex(hsv) }} />
        </span>
        <input
          {...slider}
          type="range"
          ref={inputRef}
          aria-label={labels.saturation}
          aria-valuetext={`${Math.round(s * 100)}%`}
          value={Math.round(s * 100)}
          onChange={(event) => onChange({ h, s: event.target.valueAsNumber / 100, v })}
        />
        <input
          {...slider}
          type="range"
          // The up and down keys of the first one already change this.
          tabIndex={-1}
          aria-label={labels.brightness}
          aria-valuetext={`${Math.round(v * 100)}%`}
          value={Math.round(v * 100)}
          onChange={(event) => onChange({ h, s, v: event.target.valueAsNumber / 100 })}
        />
      </span>
    </div>
  )
}

type EyeDropperWindow = Window & {
  EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> }
}

const noSubscription = () => () => {}

type ColorPickerPanelProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  /** Such as `#ffb01f`. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Ready-made colours below the rest. Pass an empty array for none. */
  presets?: readonly ColorPreset[]
  /** What a screen reader calls each part. */
  labels?: Partial<typeof DEFAULT_LABELS>
}

/** The picker itself, without a button to open it. */
function ColorPickerPanel({
  className,
  value: valueProp,
  defaultValue = "#ffb01f",
  onValueChange,
  presets = DEFAULT_PRESETS,
  labels: ownLabels,
  ...props
}: ColorPickerPanelProps) {
  const labels = { ...DEFAULT_LABELS, ...ownLabels }
  const [hsv, setHsv] = React.useState(() =>
    toHsv(readHex(valueProp ?? defaultValue) ?? "#ffb01f")
  )
  /** What is being typed. Null shows the current colour. */
  const [draft, setDraft] = React.useState<string | null>(null)
  const canPickFromScreen = React.useSyncExternalStore(
    noSubscription,
    () => "EyeDropper" in window,
    () => false
  )

  const hex = toHex(hsv)
  const outside = valueProp === undefined ? null : readHex(valueProp)
  // Changed by someone else. The position is kept apart from the value, as black
  // and grey do not say where the hue was.
  if (outside && outside !== hex) setHsv(toHsv(outside, hsv))

  function change(next: Hsv) {
    setHsv(next)
    const nextHex = toHex(next)
    if (nextHex !== hex) onValueChange?.(nextHex)
  }

  function changeHex(text: string) {
    const next = readHex(text)
    if (next) change(toHsv(next, hsv))
  }

  async function pickFromScreen() {
    const { EyeDropper } = window as EyeDropperWindow
    try {
      if (EyeDropper) changeHex((await new EyeDropper().open()).sRGBHex)
    } catch {
      // Closed without a choice.
    }
  }

  return (
    <div
      data-slot="color-picker-panel"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    >
      <ColorArea hsv={hsv} onChange={change} labels={labels} />
      {/* Colours have no reading direction. */}
      <div dir="ltr" data-base-ui-swipe-ignore="">
        <DirectionProvider direction="ltr">
          <Slider
            aria-label={labels.hue}
            min={0}
            max={360}
            value={hsv.h}
            onValueChange={(h) => change({ ...hsv, h })}
            getAriaValueText={(_, h) => `${Math.round(h)}°`}
            style={{ "--hue": `hsl(${hsv.h} 100% 50%)` } as React.CSSProperties}
            className={cn(
              "**:data-[slot=slider-range]:hidden **:data-[slot=slider-track]:shadow-none",
              "**:data-[slot=slider-track]:bg-[linear-gradient(to_right,red_1rem,yellow,lime,cyan,blue,magenta,red_calc(100%-1rem))]",
              // The key shows the hue it stands on.
              "[&_[data-slot=slider-thumb]>span]:after:absolute [&_[data-slot=slider-thumb]>span]:after:inset-0.75 [&_[data-slot=slider-thumb]>span]:after:rounded-[calc(var(--radius)*0.35)] [&_[data-slot=slider-thumb]>span]:after:bg-(--hue)"
            )}
          />
        </DirectionProvider>
      </div>
      <div className="flex items-start gap-2.5">
        <Input
          aria-label={labels.hex}
          // A code reads the same way everywhere.
          dir="ltr"
          value={draft ?? hex}
          spellCheck={false}
          autoCapitalize="none"
          autoComplete="off"
          aria-invalid={draft !== null && readHex(draft) === null}
          onChange={(event) => {
            setDraft(event.target.value)
            changeHex(event.target.value)
          }}
          onBlur={() => setDraft(null)}
          className="font-bold uppercase"
        />
        {canPickFromScreen && (
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-label={labels.eyedropper}
            onClick={pickFromScreen}
          >
            <PipetteIcon />
          </Button>
        )}
      </div>
      {presets.length > 0 && (
        <div
          role="group"
          aria-label={labels.presets}
          className="grid grid-cols-6 gap-2.5 pt-1 pb-(--depth)"
        >
          {presets.map((preset) => {
            const { value, label } =
              typeof preset === "string" ? { value: preset, label: preset } : preset
            const presetHex = readHex(value)
            if (!presetHex) return null
            const chosen = presetHex === hex
            return (
              <Pressable
                key={value}
                data-slot="color-picker-preset"
                aria-label={label}
                aria-pressed={chosen}
                onClick={() => changeHex(value)}
                style={keyStyle(presetHex)}
                className={cn(
                  "squish flex aspect-square w-full cursor-pointer items-center justify-center rounded-[calc(var(--radius)*0.7)] outline-none focus-visible:outline-3 focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring focus-visible:outline-solid aria-pressed:squish-latched",
                  isLight(presetHex) ? "text-black/80" : "text-white"
                )}
              >
                {chosen && <CheckIcon className="size-5 stroke-[3.5]" />}
              </Pressable>
            )
          })}
        </div>
      )}
    </div>
  )
}

/** Opens next to the field on a computer, and as a bottom sheet on a phone. */
function ColorPicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  presets,
  labels,
  variant = "field",
  placeholder = "Pick a colour",
  title = placeholder,
  doneLabel = "Done",
  name,
  disabled,
  className,
  style,
  onPointerDown,
  "aria-describedby": describedBy,
  ...triggerProps
}: Omit<
  React.ComponentProps<"button">,
  "value" | "defaultValue" | "children" | "title"
> &
  Pick<
    ColorPickerPanelProps,
    "value" | "defaultValue" | "onValueChange" | "presets" | "labels"
  > & {
    /** `swatch` is a square key in the colour itself. Give it an `aria-label`. */
    variant?: "field" | "swatch"
    placeholder?: string
    /** Names the picker. On phones it is the heading of the sheet. */
    title?: string
    /** The button that closes the sheet on phones. */
    doneLabel?: string
  }) {
  const isPhone = useIsPhone()
  const textId = React.useId()
  const [open, setOpen] = React.useState(false)
  const [ownValue, setOwnValue] = React.useState(defaultValue)
  const value = valueProp ?? ownValue
  const hex = value === undefined ? null : readHex(value)
  const swatch = variant === "swatch"

  const panel = (
    <ColorPickerPanel
      value={hex ?? undefined}
      onValueChange={(next) => {
        setOwnValue(next)
        onValueChange?.(next)
      }}
      presets={presets}
      labels={labels}
      className={cn(isPhone && "**:data-[slot=color-area]:h-60")}
    />
  )

  const trigger = {
    ...triggerProps,
    disabled,
    "data-slot": "color-picker-trigger",
    "data-press": "",
    "data-placeholder": hex ? undefined : "",
    // A label replaces what is inside a button, so the colour is read out as well.
    "aria-describedby": cn(textId, describedBy),
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      startPress(event)
      onPointerDown?.(event)
    },
    style: { ...(swatch && hex ? keyStyle(hex) : undefined), ...style },
    className: cn(
      "squish h-12 cursor-pointer rounded-(--radius) outline-none select-none",
      "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring",
      // Stays pushed in for as long as the picker is open.
      "data-popup-open:squish-latched disabled:pointer-events-none disabled:opacity-50",
      swatch
        ? "w-12 shrink-0 bg-secondary [--edge:var(--secondary-edge)]"
        : "flex w-full items-center gap-3 border-2 border-input bg-card px-3 text-start text-base font-bold text-card-foreground [--edge:var(--input)] [--squish-x:1.01] hover:bg-accent data-placeholder:text-muted-foreground data-popup-open:border-primary data-popup-open:[--edge:var(--primary-edge)] aria-invalid:border-destructive aria-invalid:[--edge:var(--destructive)]",
      className
    ),
    children: (
      <>
        {!swatch && (
          <span
            aria-hidden
            className="size-7 shrink-0 rounded-[calc(var(--radius)*0.5)] bg-secondary shadow-[inset_0_0_0_2px_rgb(0_0_0/0.12)]"
            style={hex ? { backgroundColor: hex } : undefined}
          />
        )}
        <span
          id={textId}
          className={swatch ? "sr-only" : cn("min-w-0 flex-1 truncate", hex && "uppercase")}
        >
          {hex ? <bdi dir="ltr">{hex}</bdi> : placeholder}
        </span>
      </>
    ),
  }

  return (
    <>
      {isPhone ? (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger {...trigger} />
          <DrawerContent>
            <DrawerTitle className="text-center">{title}</DrawerTitle>
            {panel}
            <DrawerFooter>
              <DrawerClose render={<Button size="lg" />}>{doneLabel}</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ) : (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger {...trigger} />
          <PopoverContent className="w-76" align="start" aria-label={title}>
            {panel}
          </PopoverContent>
        </Popover>
      )}
      {name && hex && (
        <input type="hidden" name={name} value={hex} disabled={disabled} />
      )}
    </>
  )
}

export { ColorPicker, ColorPickerPanel, type ColorPreset }

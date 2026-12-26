"use client"

import * as React from "react"
import { cn } from "cn"

import { confetti } from "@/registry/squish/ui/confetti"
import { Pressable } from "@/registry/squish/ui/pressable"

/**
 * Press the chest and its lid springs open. The children are what is inside,
 * and screen readers read them out.
 */
function RewardChest({
  className,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  celebrate = true,
  disabled,
  children,
  onClick,
  "aria-label": ariaLabel = "Open the chest",
  ...props
}: Omit<React.ComponentProps<typeof Pressable>, "className"> & {
  className?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Throws confetti when it opens. */
  celebrate?: boolean
}) {
  const [inner, setInner] = React.useState(defaultOpen)
  const open = openProp ?? inner

  return (
    <div
      data-slot="reward-chest"
      data-open={open ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn("group/reward-chest relative inline-block w-40 pt-24", className)}
    >
      <div className="relative">
        <Pressable
          data-slot="reward-chest-trigger"
          aria-label={ariaLabel}
          aria-expanded={open}
          disabled={disabled}
          onClick={(event) => {
            onClick?.(event)
            if (open || event.defaultPrevented) return
            setInner(true)
            onOpenChange?.(true)
            if (celebrate) confetti(event.currentTarget)
          }}
          className="group/chest w-full cursor-pointer rounded-(--radius) outline-none select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-ring disabled:cursor-not-allowed data-disabled:cursor-not-allowed group-data-open/reward-chest:cursor-default"
          {...props}
        >
          <Chest />
        </Pressable>
        <div
          role="status"
          className="pointer-events-none absolute inset-x-0 bottom-full z-10 mb-2 flex justify-center"
        >
          {open && (
            <div
              data-slot="reward-chest-content"
              className="pointer-events-auto shrink-0 text-center leading-tight font-black transition-[scale,translate,opacity] delay-100 duration-700 ease-(--ease-squish) motion-reduce:transition-none starting:translate-y-20 starting:scale-0 starting:opacity-0"
            >
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Chest() {
  return (
    <svg
      viewBox="0 0 128 100"
      aria-hidden
      className={cn(
        "w-full origin-bottom overflow-visible transition-[scale] duration-[340ms] ease-(--ease-release) group-data-[press=down]/chest:scale-x-105 group-data-[press=down]/chest:scale-y-88 group-data-[press=down]/chest:transition-none motion-reduce:transition-none motion-reduce:scale-100!",
        // Waiting to be opened, it gives a little shake now and then.
        "animate-[squish-wiggle_3.2s_ease-in-out_infinite] group-data-disabled/reward-chest:animate-none group-data-open/reward-chest:animate-none group-hover/chest:animate-none motion-reduce:animate-none",
        "group-data-disabled/reward-chest:opacity-60 group-data-disabled/reward-chest:grayscale"
      )}
    >
      {/* The dark inside, behind the lid and the front. */}
      <path d="M13 18h102v42H13z" className="fill-[color-mix(in_oklab,var(--primary-edge)_55%,black)]" />
      <ellipse
        cx="64"
        cy="46"
        rx="46"
        ry="15"
        className="fill-[color-mix(in_oklab,var(--primary)_55%,white)] opacity-0 blur-[4px] transition-opacity duration-300 group-data-open/reward-chest:opacity-100"
      />
      <g className="origin-bottom transition-[translate,rotate,scale] duration-500 ease-(--ease-squish) [transform-box:fill-box] group-data-open/reward-chest:-translate-y-[22px] group-data-open/reward-chest:scale-y-65 motion-reduce:transition-none">
        <path d="M8 46V34A28 28 0 0 1 36 6h56a28 28 0 0 1 28 28v12z" className="fill-primary" />
        <path d="M36 11h56a23 23 0 0 1 18 9H18a23 23 0 0 1 18-9z" className="fill-white opacity-35" />
        <path d="M26 7.9a28 28 0 0 1 10-1.9h4v40H26zM88 6h4a28 28 0 0 1 10 1.9V46H88z" className="fill-pop" />
        <path d="M8 40h112v6H8z" className="fill-primary-edge" />
      </g>
      <path d="M8 48h112v36a12 12 0 0 1-12 12H20A12 12 0 0 1 8 84z" className="fill-primary-edge" />
      <path d="M8 48h112v28a12 12 0 0 1-12 12H20A12 12 0 0 1 8 76z" className="fill-primary" />
      <path d="M26 48h14v40H26zM88 48h14v40H88z" className="fill-pop" />
      <path d="M26 88h14v8H26zM88 88h14v8H88z" className="fill-pop-edge" />
      <rect x="4" y="44" width="120" height="11" rx="5.5" className="fill-primary-edge" />
      <g className="origin-top transition-[translate] duration-300 ease-(--ease-squish) [transform-box:fill-box] group-data-open/reward-chest:translate-y-1.5 motion-reduce:transition-none">
        <rect x="52" y="42" width="24" height="29" rx="7" className="fill-pop-edge" />
        <rect x="52" y="39" width="24" height="28" rx="7" className="fill-white" />
        <path d="M64 47a4 4 0 0 1 2 7.5V59a2 2 0 0 1-4 0v-4.5a4 4 0 0 1 2-7.5z" className="fill-pop-edge" />
      </g>
    </svg>
  )
}

export { RewardChest }

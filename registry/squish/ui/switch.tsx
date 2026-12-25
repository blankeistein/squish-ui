"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

import { startPress } from "@/registry/squish/ui/pressable"

function Switch({
  className,
  size = "default",
  onPointerDown,
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-start rounded-full border-2 border-input bg-input p-0.5 shadow-[inset_0_3px_0_rgb(0_0_0/0.16)] transition-colors outline-none after:absolute after:-inset-2 focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:border-ring data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:h-8 data-[size=default]:w-14 data-[size=sm]:h-6 data-[size=sm]:w-10",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          // The thumb is a small keycap. It stretches towards the middle while held.
          "pointer-events-none block rounded-full bg-white shadow-[0_3px_0_#b9bfc9] transition-[translate,width,box-shadow] duration-300 ease-(--ease-squish) motion-reduce:transition-none",
          "group-data-[size=default]/switch:h-[21px] group-data-[size=default]/switch:w-6 group-data-[size=default]/switch:data-checked:translate-x-6 rtl:group-data-[size=default]/switch:data-checked:-translate-x-6",
          "group-data-[size=default]/switch:group-data-[press=down]/switch:w-8 group-data-[size=default]/switch:group-data-[press=down]/switch:data-checked:translate-x-4 rtl:group-data-[size=default]/switch:group-data-[press=down]/switch:data-checked:-translate-x-4",
          "group-data-[size=sm]/switch:h-[13px] group-data-[size=sm]/switch:w-4 group-data-[size=sm]/switch:data-checked:translate-x-4 rtl:group-data-[size=sm]/switch:data-checked:-translate-x-4",
          "group-data-[size=sm]/switch:group-data-[press=down]/switch:w-5 group-data-[size=sm]/switch:group-data-[press=down]/switch:data-checked:translate-x-3 rtl:group-data-[size=sm]/switch:group-data-[press=down]/switch:data-checked:-translate-x-3",
          "group-data-disabled/switch:shadow-none"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }

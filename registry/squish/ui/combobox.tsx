"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"

const Combobox = ComboboxPrimitive.Root

// Sunk in like an input, since you type into it.
const fieldStyles =
  "flex w-full min-w-0 cursor-text items-center rounded-(--radius) border-2 border-input bg-card text-base font-medium text-card-foreground shadow-[inset_0_3px_0_var(--muted)] transition-[border-color] has-[input:focus-visible]:border-primary has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-ring/40 has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]:focus-visible]:outline-destructive/40 has-[input:disabled]:pointer-events-none has-[input:disabled]:opacity-50 data-invalid:border-destructive data-popup-open:border-primary"

// The field around it shows the focus.
const inputStyles =
  "min-w-0 flex-1 bg-transparent outline-hidden placeholder:text-muted-foreground"

const innerButton =
  "text-muted-foreground focus-visible:outline-offset-0 [--depth:0px]"

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />
}

/** Opens the list. Render it as a Button to keep the search box inside the list. */
function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn(
        "group/combobox-trigger data-popup-open:[&.squish]:squish-latched",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon className="text-muted-foreground transition-[rotate] duration-300 ease-(--ease-squish) group-data-popup-open/combobox-trigger:rotate-180 motion-reduce:transition-none" />
    </ComboboxPrimitive.Trigger>
  )
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      aria-label="Clear"
      render={<Button variant="ghost" size="icon-sm" />}
      className={cn(innerButton, className)}
      {...props}
    >
      <XIcon />
    </ComboboxPrimitive.Clear>
  )
}

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...props
}: ComboboxPrimitive.Input.Props & {
  showTrigger?: boolean
  showClear?: boolean
}) {
  // Until the page is interactive, Base UI gives the button the id of the input.
  const triggerId = React.useId()

  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      className={cn(
        fieldStyles,
        "h-12 shrink-0 pe-1.5 in-data-[slot=combobox-content]:rounded-[calc(var(--radius)*0.8)]",
        className
      )}
    >
      <ComboboxPrimitive.Input
        data-slot="combobox-input"
        disabled={disabled}
        className={cn(inputStyles, "h-full rounded-[inherit] pe-1 ps-4")}
        {...props}
      />
      {children}
      {showClear && <ComboboxClear disabled={disabled} />}
      {showTrigger && (
        <ComboboxTrigger
          aria-label="Show options"
          disabled={disabled}
          render={<Button id={triggerId} variant="ghost" size="icon-sm" />}
          className={innerButton}
        />
      )}
    </ComboboxPrimitive.InputGroup>
  )
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 12,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          className={cn(
            // Leaves room for the edge when the list fills the screen.
            "squish-edge flex max-h-[min(calc(var(--available-height)-var(--depth)),23rem)] w-(--anchor-width) max-w-(--available-width) min-w-48 origin-(--transform-origin) flex-col gap-1.5 rounded-[calc(var(--radius)*0.8+6px)] border-2 border-border bg-popover p-1.5 text-popover-foreground outline-hidden [--edge:var(--card-edge)]",
            "transition-[scale,opacity] duration-[260ms,100ms] ease-(--ease-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-100 data-ending-style:ease-in data-starting-style:scale-85 data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "min-h-0 overflow-y-auto overscroll-contain rounded-[calc(var(--radius)*0.8)] outline-hidden data-empty:hidden",
        className
      )}
      {...props}
    />
  )
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-[calc(var(--radius)*0.8)] py-1.5 pe-10 ps-3 text-base font-medium select-none",
        // The highlight follows both the pointer and the arrow keys.
        "outline-hidden data-highlighted:bg-secondary data-highlighted:text-secondary-foreground data-selected:font-bold",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_.lucide]:stroke-[2.75] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="absolute end-2.5 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground" />
        }
      >
        <CheckIcon className="size-4 stroke-[3.5]!" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

function ComboboxGroup({ ...props }: ComboboxPrimitive.Group.Props) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" {...props} />
}

/** Names a group, so it has to sit inside `ComboboxGroup`. */
function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(
        "px-3 pt-2 pb-1 text-sm font-bold text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  )
}

/** Always keep it mounted: it tells screen readers when nothing matches. */
function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "px-3 text-center text-muted-foreground not-empty:py-5 empty:-mt-1.5",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("pointer-events-none mx-3 my-1.5 h-0.5 bg-border", className)}
      {...props}
    />
  )
}

/** The field for several choices. It grows as chips are added. */
function ComboboxChips({
  className,
  ref,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips>) {
  return (
    <ComboboxPrimitive.InputGroup
      ref={ref}
      data-slot="combobox-chips"
      className={cn(fieldStyles, "min-h-12 p-1.5", className)}
    >
      <ComboboxPrimitive.Chips
        className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5"
        {...props}
      />
    </ComboboxPrimitive.InputGroup>
  )
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "flex h-8 max-w-full cursor-default items-center gap-0.5 rounded-[calc(var(--radius)*0.65)] bg-secondary px-3 text-sm font-bold text-secondary-foreground outline-none has-data-[slot=combobox-chip-remove]:pe-0.5",
        "focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-ring",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label="Remove"
          render={<Button variant="ghost" size="icon-xs" />}
          className="rounded-[calc(var(--radius)*0.5)] text-current hover:bg-foreground/10 focus-visible:outline-offset-0 [--depth:0px]"
        >
          <XIcon />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  )
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chips-input"
      className={cn(inputStyles, "h-8 min-w-20 px-2.5", className)}
      {...props}
    />
  )
}

/** Only for code written for shadcn/ui. The list finds the chips by itself. */
function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
}

"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { startPress } from "@/registry/squish/ui/pressable"

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "squish-edge rounded-(--radius) border-2 border-border bg-card text-card-foreground [--edge:var(--card-edge)]",
        "transition-[translate,box-shadow] duration-[340ms] ease-(--ease-release) motion-reduce:transition-none",
        // Open items stay pushed halfway in. Pressing the title moves the whole
        // card, and only this one when accordions are nested.
        "data-open:squish-latched",
        "has-[>[data-slot=accordion-header]>[data-press=down]]:translate-y-(--depth) has-[>[data-slot=accordion-header]>[data-press=down]]:shadow-none has-[>[data-slot=accordion-header]>[data-press=down]]:transition-none",
        "data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  onPointerDown,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header data-slot="accordion-header" className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        data-press=""
        onPointerDown={(event) => {
          startPress(event)
          onPointerDown?.(event)
        }}
        className={cn(
          "group/accordion-trigger relative flex min-h-14 flex-1 cursor-pointer touch-manipulation items-center justify-between gap-4 rounded-[calc(var(--radius)-2px)] py-3 pe-3 ps-5 text-start text-base font-bold outline-none select-none hover:bg-accent",
          "focus-visible:outline-3 focus-visible:outline-solid focus-visible:-outline-offset-5 focus-visible:outline-ring",
          // The card moves away from a pointer on its top rim. This keeps that
          // strip clickable while it is down.
          "before:absolute before:inset-x-0 before:-top-[calc(var(--depth)*2)] before:hidden before:h-[calc(var(--depth)*2)] data-[press=down]:before:block",
          "aria-disabled:cursor-not-allowed aria-disabled:hover:bg-transparent",
          className
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          data-slot="accordion-trigger-icon"
          className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground transition-[rotate,background-color,color] duration-300 ease-(--ease-squish) group-aria-expanded/accordion-trigger:rotate-180 group-aria-expanded/accordion-trigger:bg-primary group-aria-expanded/accordion-trigger:text-primary-foreground motion-reduce:transition-none"
        >
          <ChevronDownIcon className="size-5 stroke-3" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.34,1.15,0.64,1)] data-ending-style:h-0 data-ending-style:duration-200 data-ending-style:ease-out data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div
        className={cn(
          "px-5 pt-1 pb-5 text-muted-foreground [&_a]:font-bold [&_a]:text-primary-text [&_a]:underline [&_a]:underline-offset-4 [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }

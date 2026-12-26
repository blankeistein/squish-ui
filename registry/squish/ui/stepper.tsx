"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "cn"

import { Pressable } from "@/registry/squish/ui/pressable"

const StepperContext = React.createContext<{
  value: number
  onValueChange?: (value: number) => void
}>({ value: 1 })

const StepperItemContext = React.createContext({ step: 1, titleId: "" })

/**
 * The steps of something longer. With `onValueChange` the steps that are done
 * become keys, to go back to them. One past the last step means all is done.
 */
function Stepper({
  className,
  value,
  onValueChange,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"ol"> & {
  /** The step you are on, counting from 1. */
  value: number
  onValueChange?: (value: number) => void
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <StepperContext.Provider value={{ value, onValueChange }}>
      <ol
        data-slot="stepper"
        data-orientation={orientation}
        className={cn(
          "group/stepper flex w-full data-[orientation=vertical]:flex-col",
          className
        )}
        {...props}
      />
    </StepperContext.Provider>
  )
}

function StepperItem({
  className,
  step,
  doneLabel = "Done",
  children,
  ...props
}: React.ComponentProps<"li"> & {
  /** Which step it is, counting from 1. */
  step: number
  /** What screen readers say before a step that is done. */
  doneLabel?: string
}) {
  const { value } = React.useContext(StepperContext)
  const titleId = React.useId()
  const state = step < value ? "done" : step === value ? "current" : "upcoming"

  return (
    <StepperItemContext.Provider value={{ step, titleId }}>
      <li
        data-slot="stepper-item"
        data-state={state}
        aria-current={state === "current" ? "step" : undefined}
        className={cn(
          "group/stepper-item relative flex min-w-0 flex-1",
          "group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:items-center group-data-[orientation=horizontal]/stepper:gap-3 group-data-[orientation=horizontal]/stepper:px-1 group-data-[orientation=horizontal]/stepper:text-center",
          "group-data-[orientation=vertical]/stepper:gap-4 group-data-[orientation=vertical]/stepper:not-last:pb-8",
          className
        )}
        {...props}
      >
        {/* The line to the next step. */}
        <span
          aria-hidden
          className={cn(
            "absolute overflow-hidden rounded-full bg-secondary group-last/stepper-item:hidden",
            "group-data-[orientation=horizontal]/stepper:start-[calc(50%+1.75rem)] group-data-[orientation=horizontal]/stepper:top-4.5 group-data-[orientation=horizontal]/stepper:h-2 group-data-[orientation=horizontal]/stepper:w-[calc(100%-3.5rem)]",
            "group-data-[orientation=vertical]/stepper:start-4.75 group-data-[orientation=vertical]/stepper:top-[calc(2.75rem+var(--depth)+0.375rem)] group-data-[orientation=vertical]/stepper:bottom-1.5 group-data-[orientation=vertical]/stepper:w-1.5"
          )}
        >
          <span className="absolute inset-0 origin-top rounded-full bg-primary transition-[scale] duration-500 ease-out group-not-data-[state=done]/stepper-item:group-data-[orientation=horizontal]/stepper:scale-x-0 group-not-data-[state=done]/stepper-item:group-data-[orientation=vertical]/stepper:scale-y-0 group-data-[orientation=horizontal]/stepper:origin-left group-data-[orientation=horizontal]/stepper:rtl:origin-right motion-reduce:transition-none" />
        </span>
        <StepperIndicator doneLabel={doneLabel} />
        <div className="flex min-w-0 flex-col gap-1 group-data-[orientation=vertical]/stepper:flex-1 group-data-[orientation=vertical]/stepper:pt-2">
          {children}
        </div>
      </li>
    </StepperItemContext.Provider>
  )
}

function StepperIndicator({ doneLabel }: { doneLabel: string }) {
  const { value, onValueChange } = React.useContext(StepperContext)
  const { step, titleId } = React.useContext(StepperItemContext)
  const done = step < value
  const face = done ? (
    <CheckIcon
      aria-hidden
      className="size-6 stroke-[4] transition-[scale] duration-500 ease-(--ease-squish) motion-reduce:transition-none starting:scale-0"
    />
  ) : (
    <span aria-hidden>{step}</span>
  )
  const shape =
    "z-10 grid size-11 shrink-0 place-items-center rounded-full text-lg font-black tabular-nums"

  if (done && onValueChange)
    return (
      <Pressable
        data-slot="stepper-indicator"
        aria-labelledby={titleId}
        onClick={() => onValueChange(step)}
        className={cn(
          shape,
          "squish cursor-pointer bg-primary text-primary-foreground outline-none [--edge:var(--primary-edge)] after:absolute after:-inset-1 hover:brightness-105 focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-[calc(var(--depth)+2px)] focus-visible:outline-ring"
        )}
      >
        {face}
      </Pressable>
    )

  return (
    <span
      data-slot="stepper-indicator"
      className={cn(
        shape,
        "relative transition-[background-color,color] duration-200",
        done && "bg-primary text-primary-foreground",
        step === value &&
          "bg-card text-primary-text shadow-[inset_0_0_0_4px_var(--primary)]",
        step > value && "bg-secondary text-secondary-foreground"
      )}
    >
      {done && <span className="sr-only">{doneLabel}</span>}
      {face}
    </span>
  )
}

function StepperTitle({ className, ...props }: React.ComponentProps<"div">) {
  const { titleId } = React.useContext(StepperItemContext)
  return (
    <div
      id={titleId}
      data-slot="stepper-title"
      className={cn(
        "leading-tight font-extrabold text-balance group-data-[orientation=horizontal]/stepper:text-sm group-data-[state=current]/stepper-item:text-primary-text group-data-[state=upcoming]/stepper-item:text-muted-foreground sm:group-data-[orientation=horizontal]/stepper:text-base",
        className
      )}
      {...props}
    />
  )
}

function StepperDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stepper-description"
      className={cn("text-sm leading-snug text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Stepper, StepperDescription, StepperItem, StepperTitle }

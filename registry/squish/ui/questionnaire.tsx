"use client"

import * as React from "react"
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire"
import { cn } from "cn"
import { ArrowLeftIcon, CheckIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { startPress } from "@/registry/squish/ui/pressable"
import { Progress } from "@/registry/squish/ui/progress"

/** A form that shows one question at a time. Pass `items` so it works before JavaScript loads. */
function Questionnaire({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Root>) {
  return (
    <QuestionnairePrimitive.Root
      data-slot="questionnaire"
      className={cn("flex w-full min-w-0 flex-col gap-6", className)}
      {...props}
    />
  )
}

/** Children replace the "1 / 3" next to the bar. */
function QuestionnaireProgress({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof QuestionnairePrimitive.Progress>, "render">) {
  return (
    <QuestionnairePrimitive.Progress
      data-slot="questionnaire-progress"
      className={cn("flex items-center gap-4", className)}
      {...props}
      render={(rootProps, { current, total }) => (
        <div {...rootProps}>
          <Progress
            aria-hidden
            value={current}
            max={total || 1}
            className="flex-1"
          />
          <span className="min-w-[4ch] text-end text-sm font-bold text-muted-foreground tabular-nums">
            {children ?? (total > 0 && `${current} / ${total}`)}
          </span>
        </div>
      )}
    />
  )
}

function QuestionnaireItem({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Item>) {
  return (
    <QuestionnairePrimitive.Item
      data-slot="questionnaire-item"
      className={cn(
        "flex min-w-0 flex-col gap-5 border-0 p-0 outline-hidden",
        // Each question pops up as it takes its turn.
        "transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none starting:translate-y-4 starting:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireTitle({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Title>) {
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      className={cn(
        "mb-5 text-2xl leading-tight font-extrabold text-balance has-[+[data-slot=questionnaire-description]]:mb-1.5",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireDescription({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Description>) {
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      className={cn("text-base text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

function QuestionnaireChoices({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choices>) {
  return (
    <QuestionnairePrimitive.Choices
      data-slot="questionnaire-choices"
      className={cn(
        "grid min-w-0 gap-[calc(var(--depth)+0.5rem)] pb-(--depth)",
        className
      )}
      {...props}
    />
  )
}

/** Round mark for one answer, square with a tick for `multiple`. */
function QuestionnaireChoice({
  children,
  className,
  tile = false,
  onPointerDown,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choice> & {
  /** Centres a picture above its name, for choices side by side. */
  tile?: boolean
}) {
  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      data-tile={tile || undefined}
      data-press=""
      onPointerDown={(event) => {
        startPress(event)
        onPointerDown?.(event)
      }}
      className={cn(
        "group/questionnaire-choice squish flex min-h-14 cursor-pointer items-center gap-3 rounded-(--radius) border-2 border-input bg-card px-4 py-2.5 text-start text-card-foreground select-none data-tile:justify-center data-tile:py-4 data-tile:text-center [--edge:var(--input)] [--squish-x:1] [--squish-y:0.985] hover:bg-accent",
        "has-[>input:focus-visible]:outline-3 has-[>input:focus-visible]:outline-offset-[calc(var(--depth)+2px)] has-[>input:focus-visible]:outline-ring has-[>input:focus-visible]:outline-solid",
        // A chosen answer stays pushed halfway in, like a latched key.
        "data-checked:squish-latched data-checked:border-primary data-checked:[--edge:var(--primary-edge)]",
        // Red is for the wrong answer, or for all of them when there is none yet.
        "data-checked:data-invalid:border-destructive data-checked:data-invalid:[--edge:var(--destructive)] [fieldset:not(:has(:checked))_&]:data-invalid:border-destructive [fieldset:not(:has(:checked))_&]:data-invalid:[--edge:var(--destructive)]",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <QuestionnairePrimitive.ChoiceInput
        data-slot="questionnaire-choice-input"
        className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
      />
      <span
        aria-hidden
        data-slot="questionnaire-choice-indicator"
        className="grid size-6 shrink-0 group-data-tile/questionnaire-choice:hidden place-items-center rounded-[min(calc(var(--radius)*0.45),0.5rem)] border-2 border-input bg-background text-primary-foreground group-data-checked/questionnaire-choice:border-primary group-data-checked/questionnaire-choice:bg-primary group-data-[type=radio]/questionnaire-choice:rounded-full"
      >
        <span className="size-2.5 scale-0 rounded-full bg-current transition-[scale] duration-300 ease-(--ease-release) group-data-checked/questionnaire-choice:scale-100 group-data-[type=checkbox]/questionnaire-choice:hidden motion-reduce:transition-none" />
        <CheckIcon className="size-4 scale-0 stroke-[3.75] transition-[scale] duration-300 ease-(--ease-release) group-data-checked/questionnaire-choice:scale-100 group-data-[type=radio]/questionnaire-choice:hidden motion-reduce:transition-none" />
      </span>
      <QuestionnairePrimitive.ChoiceLabel
        data-slot="questionnaire-choice-label"
        className="flex min-w-0 flex-1 flex-col gap-0.5 leading-snug font-bold group-data-tile/questionnaire-choice:items-center group-data-tile/questionnaire-choice:gap-2"
      >
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut
        data-slot="questionnaire-choice-shortcut"
        // Phones have no keys to press.
        className="hidden size-7 shrink-0 group-data-tile/questionnaire-choice:absolute group-data-tile/questionnaire-choice:top-2 group-data-tile/questionnaire-choice:end-2 place-items-center rounded-[calc(var(--radius)*0.4)] border-2 border-border text-sm font-bold text-muted-foreground group-data-[shortcut]/questionnaire-choice:grid pointer-coarse:hidden!"
      />
    </QuestionnairePrimitive.Choice>
  )
}

function QuestionnaireChoiceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("text-sm font-medium text-muted-foreground", className)}
      {...props}
    />
  )
}

/** An answer in their own words. Give it an `aria-label`. */
function QuestionnaireInput({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Input>) {
  return (
    <QuestionnairePrimitive.Input
      data-slot="questionnaire-input"
      className={cn(
        "h-14 w-full min-w-0 rounded-(--radius) border-2 border-input bg-card px-4 text-base font-medium text-card-foreground shadow-[inset_0_3px_0_var(--muted)] transition-[border-color] outline-none placeholder:text-muted-foreground",
        "focus-visible:border-primary focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-ring/40",
        "aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive/40",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

/** Hidden until something is wrong. Children replace the standard message. */
function QuestionnaireError({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Error>) {
  return (
    <QuestionnairePrimitive.Error
      data-slot="questionnaire-error"
      className={cn("text-sm font-bold text-destructive-text", className)}
      {...props}
    />
  )
}

function QuestionnaireActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn("flex w-full items-center gap-2 sm:gap-3", className)}
      {...props}
    />
  )
}

type ActionProps<Part extends React.ElementType> = Omit<
  React.ComponentProps<Part>,
  "render"
> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">

/** An arrow, unless you give it a label. */
function QuestionnairePrevious({
  children,
  size = children ? "default" : "icon",
  variant = "outline",
  ...props
}: ActionProps<typeof QuestionnairePrimitive.Previous>) {
  return (
    <QuestionnairePrimitive.Previous
      data-slot="questionnaire-previous"
      aria-label={children ? undefined : "Previous"}
      render={<Button size={size} variant={variant} />}
      {...props}
    >
      {children ?? <ArrowLeftIcon className="rtl:rotate-180" />}
    </QuestionnairePrimitive.Previous>
  )
}

/** Only shows on questions that are not `required`. */
function QuestionnaireSkip({
  children,
  size = "default",
  variant = "ghost",
  className,
  ...props
}: ActionProps<typeof QuestionnairePrimitive.Skip>) {
  return (
    <QuestionnairePrimitive.Skip
      data-slot="questionnaire-skip"
      render={<Button size={size} variant={variant} />}
      className={cn("ms-auto max-sm:px-3", className)}
      {...props}
    >
      {children ?? "Skip"}
    </QuestionnairePrimitive.Skip>
  )
}

// Next and Submit take turns, and move over when there is no Skip.
const forwardStyles =
  "ms-auto [[data-slot=questionnaire-skip]:not([hidden])~&]:ms-0"

function QuestionnaireNext({
  children,
  size = "default",
  variant = "default",
  className,
  ...props
}: ActionProps<typeof QuestionnairePrimitive.Next>) {
  return (
    <QuestionnairePrimitive.Next
      data-slot="questionnaire-next"
      render={<Button size={size} variant={variant} />}
      className={cn(forwardStyles, className)}
      {...props}
    >
      {children ?? "Next"}
    </QuestionnairePrimitive.Next>
  )
}

function QuestionnaireSubmit({
  children,
  size = "default",
  variant = "default",
  className,
  ...props
}: ActionProps<typeof QuestionnairePrimitive.Submit>) {
  return (
    <QuestionnairePrimitive.Submit
      data-slot="questionnaire-submit"
      render={<Button size={size} variant={variant} />}
      className={cn(forwardStyles, className)}
      {...props}
    >
      {children ?? "Submit"}
    </QuestionnairePrimitive.Submit>
  )
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
}

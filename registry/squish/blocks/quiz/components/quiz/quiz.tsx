"use client"

import * as React from "react"
import { CheckIcon, FlameIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/registry/squish/ui/alert-dialog"
import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import { Progress } from "@/registry/squish/ui/progress"

import { Choose, Match, NumberGuess, Order, Several } from "./answers"
import {
  firstAnswer,
  isComplete,
  isRight,
  QUESTIONS,
  solution,
  type Answer,
  type Question,
} from "./data"
import { Results, Start, type Score } from "./screens"

/** `footer` goes below the first and the last screen. */
export function Quiz({ footer }: { footer?: React.ReactNode }) {
  const [screen, setScreen] = React.useState<"start" | "questions" | "results">("start")
  const [score, setScore] = React.useState<Score>()

  if (screen === "start") return <Start onStart={() => setScreen("questions")} footer={footer} />
  if (screen === "results" && score)
    return <Results score={score} onAgain={() => setScreen("questions")} footer={footer} />
  return (
    <Questions
      questions={QUESTIONS}
      onLeave={() => setScreen("start")}
      onFinish={(score) => {
        setScore(score)
        setScreen("results")
      }}
    />
  )
}

function Questions({
  questions,
  onLeave,
  onFinish,
}: {
  questions: Question[]
  onLeave: () => void
  onFinish: (score: Score) => void
}) {
  /** What is left to answer. A question you miss goes to the back. */
  const [queue, setQueue] = React.useState(questions)
  const [turn, setTurn] = React.useState(0)
  const [answer, setAnswer] = React.useState<Answer>(() => firstAnswer(questions[0]))
  const [result, setResult] = React.useState<"right" | "wrong">()
  const [missed, setMissed] = React.useState<Question[]>([])
  const [streak, setStreak] = React.useState(0)
  const [bestStreak, setBestStreak] = React.useState(0)
  const [leaving, setLeaving] = React.useState(false)
  const [startedAt] = React.useState(() => Date.now())

  const heading = React.useRef<HTMLHeadingElement>(null)
  const question = queue[0]
  const checked = result !== undefined
  const done = questions.length - queue.length + (result === "right" ? 1 : 0)

  // Each question starts at its text, for screen readers and for the keyboard.
  React.useEffect(() => heading.current?.focus(), [turn])

  function check(answer: Answer) {
    if (isRight(question, answer)) {
      setResult("right")
      setStreak(streak + 1)
      setBestStreak(Math.max(bestStreak, streak + 1))
    } else {
      setResult("wrong")
      setStreak(0)
      if (!missed.includes(question)) setMissed([...missed, question])
    }
  }

  function change(next: Answer) {
    if (checked) return
    setAnswer(next)
    // The last pair already proves it.
    if (question.type === "match" && isComplete(question, next)) check(next)
  }

  function next() {
    const rest = result === "right" ? queue.slice(1) : [...queue.slice(1), question]
    if (rest.length === 0) {
      const seconds = Math.round((Date.now() - startedAt) / 1000)
      onFinish({ total: questions.length, missed, seconds, bestStreak })
      return
    }
    setQueue(rest)
    setTurn(turn + 1)
    setAnswer(firstAnswer(rest[0]))
    setResult(undefined)
  }

  // The number keys press the answers, and Enter checks.
  const onKeyDown = React.useEffectEvent((event: KeyboardEvent) => {
    if (leaving || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === "Enter") {
      // A button in focus already does something of its own.
      if ((event.target as HTMLElement).closest("button, a")) return
      if (checked || !isComplete(question, answer)) return
      // Continue takes the focus, and this same press should not reach it.
      event.preventDefault()
      check(answer)
    } else if (/^[1-9]$/.test(event.key)) {
      document.querySelector<HTMLElement>(`[data-option="${event.key}"]`)?.click()
    }
  })
  React.useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event)
    window.addEventListener("keydown", listener)
    return () => window.removeEventListener("keydown", listener)
  }, [])

  const props = { answer, checked, onAnswer: change }

  return (
    <div className="flex min-h-svh flex-col overflow-x-clip">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-4 pt-5 pb-2">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Leave the quiz"
          onClick={() => setLeaving(true)}
        >
          <XIcon />
        </Button>
        <Progress
          className="flex-1"
          value={(done / questions.length) * 100}
          aria-label="Progress"
          getAriaValueText={() => `${done} of ${questions.length} done`}
        />
        <span
          className={cn(
            "flex min-w-12 items-center justify-end gap-1 text-lg font-black tabular-nums transition-colors",
            streak > 0 ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <FlameIcon
            key={streak}
            aria-hidden
            className={cn(
              "size-6 stroke-[2.5] transition-[scale] duration-400 ease-(--ease-release) motion-reduce:transition-none",
              streak > 0 && "fill-warning text-warning starting:scale-50"
            )}
          />
          {streak}
          <span className="sr-only"> right in a row</span>
        </span>
      </header>

      <main
        key={turn}
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 sm:justify-center px-4 py-8 transition-[translate,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-x-12 starting:opacity-0 motion-reduce:transition-none rtl:starting:-translate-x-12"
      >
        <div className="flex items-center gap-5">
          {question.emoji && (
            <span aria-hidden className="text-6xl sm:text-7xl">{question.emoji}</span>
          )}
          <div className="grid justify-items-start gap-2">
            {turn >= questions.length && <Badge variant="warning">One more time</Badge>}
            <h1
              ref={heading}
              tabIndex={-1}
              className="text-2xl leading-tight font-black text-balance outline-hidden sm:text-4xl"
            >
              {question.text}
            </h1>
            {question.type === "several" && (
              <p className="text-muted-foreground">Pick all that fit.</p>
            )}
          </div>
        </div>
        {question.type === "choose" && <Choose question={question} {...props} />}
        {question.type === "several" && <Several question={question} {...props} />}
        {question.type === "number" && <NumberGuess question={question} {...props} />}
        {question.type === "order" && <Order question={question} {...props} />}
        {question.type === "match" && <Match question={question} {...props} />}
      </main>

      <footer
        className={cn(
          "sticky bottom-0 z-20 border-t-2 border-border bg-background transition-colors duration-200",
          result === "right" &&
            "border-success bg-[color-mix(in_oklab,var(--success)_18%,var(--background))]",
          result === "wrong" &&
            "border-destructive bg-[color-mix(in_oklab,var(--destructive)_14%,var(--background))]"
        )}
      >
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 pt-4 pb-[calc(var(--depth)+1rem)] max-sm:flex-col max-sm:items-stretch sm:min-h-28 sm:justify-between">
          <div role="status" className="min-w-0 flex-1">
            {result && (
              <div className="flex items-start gap-4 transition-[translate,opacity] duration-300 ease-(--ease-release) starting:translate-y-6 starting:opacity-0 motion-reduce:transition-none">
                <span
                  aria-hidden
                  className={cn(
                    "grid size-12 shrink-0 place-items-center rounded-full text-white [&_svg]:size-7 [&_svg]:stroke-[3.5]",
                    result === "right" ? "bg-success" : "bg-destructive"
                  )}
                >
                  {result === "right" ? <CheckIcon /> : <XIcon />}
                </span>
                <div className="grid gap-0.5">
                  <p className="text-xl font-black">
                    {result === "right"
                      ? streak >= 3 ? `${streak} in a row!` : "That is right!"
                      : "Not quite"}
                  </p>
                  {result === "wrong" && (
                    <p className="font-bold">
                      {question.type === "several" ? "Answers" : "Answer"}: {solution(question)}
                    </p>
                  )}
                  <p className="text-pretty">{question.fact}</p>
                </div>
              </div>
            )}
            {!result && question.type === "match" && (
              <p className="text-center font-bold text-muted-foreground">
                Pick one on each side.
              </p>
            )}
          </div>
          {result ? (
            <Button
              // A button of its own, so it takes the focus and Enter goes on.
              key="next"
              autoFocus
              size="lg"
              variant={result === "wrong" ? "destructive" : "default"}
              className={cn(
                result === "right" &&
                  "bg-success text-success-foreground [--edge:var(--success-edge)]"
              )}
              onClick={next}
            >
              Continue
            </Button>
          ) : (
            question.type !== "match" && (
              <Button
                key="check"
                size="lg"
                disabled={!isComplete(question, answer)}
                onClick={() => check(answer)}
              >
                Check
              </Button>
            )
          )}
        </div>
      </footer>

      <AlertDialog open={leaving} onOpenChange={setLeaving}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Leave the quiz?</AlertDialogTitle>
            <AlertDialogDescription>
              Your answers are not saved, so next time you start from the first question.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep playing</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={onLeave}>
              Leave
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

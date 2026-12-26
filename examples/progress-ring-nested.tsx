import { ProgressRing } from "@/registry/squish/ui/progress-ring"

const GOALS = [
  { name: "Lessons", text: "4 of 5", value: 80, dot: "bg-primary" },
  { name: "Minutes", text: "12 of 20", value: 60, dot: "bg-pop" },
  { name: "New words", text: "9 of 10", value: 90, dot: "bg-success" },
]

export default function Example() {
  const [lessons, minutes, words] = GOALS

  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ProgressRing value={lessons.value} aria-label={lessons.name} className="size-44">
        <ProgressRing
          value={minutes.value}
          variant="pop"
          thickness={18}
          aria-label={minutes.name}
          className="size-[70%]"
        >
          <ProgressRing
            value={words.value}
            variant="success"
            thickness={29}
            aria-label={words.name}
            className="size-[58%]"
          />
        </ProgressRing>
      </ProgressRing>
      <ul className="grid gap-3">
        {GOALS.map((goal) => (
          <li key={goal.name} className="flex items-center gap-3 font-bold">
            <span aria-hidden className={`size-4 rounded-full ${goal.dot}`} />
            {goal.name}
            <span className="ms-auto ps-3 text-muted-foreground tabular-nums">{goal.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

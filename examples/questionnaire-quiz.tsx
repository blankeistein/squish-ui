"use client"

import * as React from "react"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/registry/squish/ui/questionnaire"

const planets = [
  { value: "mars", emoji: "🔴", label: "Mars" },
  { value: "saturn", emoji: "🪐", label: "Saturn" },
  { value: "moon", emoji: "🌕", label: "The Moon" },
  { value: "earth", emoji: "🌍", label: "Earth" },
]
const items = [{ name: "planet", required: true, choices: planets }]

export default function Example() {
  const [result, setResult] = React.useState<"right" | "wrong">()

  return (
    <Questionnaire
      items={items}
      shortcuts="numbers"
      className="max-w-sm"
      onChange={() => setResult(undefined)}
      onSubmit={(event) => {
        event.preventDefault()
        const answer = new FormData(event.currentTarget).get("planet")
        setResult(answer === "saturn" ? "right" : "wrong")
      }}
    >
      <QuestionnaireItem name="planet" required invalid={result === "wrong"}>
        <QuestionnaireTitle>Which one is a gas giant?</QuestionnaireTitle>
        <QuestionnaireChoices className="grid-cols-2">
          {planets.map((planet) => (
            <QuestionnaireChoice key={planet.value} value={planet.value} tile>
              <span aria-hidden className="text-5xl">{planet.emoji}</span>
              {planet.label}
            </QuestionnaireChoice>
          ))}
        </QuestionnaireChoices>
        <QuestionnaireError>
          {result === "wrong" ? "Not that one. You can stand on it." : "Choose one first."}
        </QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <p role="status" className="font-bold">{result === "right" && "Yes! It would float in water."}</p>
        <QuestionnaireSubmit>Check</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}

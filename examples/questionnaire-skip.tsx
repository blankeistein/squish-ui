"use client"

import * as React from "react"

import { Card, CardContent } from "@/registry/squish/ui/card"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/registry/squish/ui/questionnaire"

const found = [
  { value: "friend", label: "From a friend" },
  { value: "shop", label: "In a shop" },
]
const items = [{ name: "found", choices: found }, { name: "wish" }]

export default function Example() {
  const [sent, setSent] = React.useState(false)

  return (
    <Card className="w-full max-w-md">
      <CardContent>
        {sent ? (
          <p role="status" className="py-6 text-center text-xl font-extrabold">
            Thanks for telling us
          </p>
        ) : (
          <Questionnaire
            items={items}
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <QuestionnaireProgress />
            <QuestionnaireItem name="found">
              <QuestionnaireTitle>How did you find us?</QuestionnaireTitle>
              <QuestionnaireChoices>
                {found.map((choice) => (
                  <QuestionnaireChoice key={choice.value} value={choice.value}>
                    {choice.label}
                  </QuestionnaireChoice>
                ))}
                <QuestionnaireInput aria-label="Another way" placeholder="Another way" />
              </QuestionnaireChoices>
            </QuestionnaireItem>
            <QuestionnaireItem name="wish">
              <QuestionnaireTitle>What should we make next?</QuestionnaireTitle>
              <QuestionnaireDescription>We read every answer.</QuestionnaireDescription>
              <QuestionnaireInput aria-label="Your idea" placeholder="A teapot that…" />
            </QuestionnaireItem>
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireSkip />
              <QuestionnaireNext />
              <QuestionnaireSubmit>Send</QuestionnaireSubmit>
            </QuestionnaireActions>
          </Questionnaire>
        )}
      </CardContent>
    </Card>
  )
}

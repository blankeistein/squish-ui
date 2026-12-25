"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/registry/squish/ui/questionnaire"

const items = [
  {
    name: "goal",
    title: "What do you want to cook?",
    text: "We start with recipes for this.",
    choices: [
      { value: "fast", label: "Quick dinners", text: "On the table in 20 minutes" },
      { value: "baking", label: "Bread and cakes", text: "For slow weekends" },
      { value: "guests", label: "Food for friends", text: "Big pans, easy to share" },
    ],
  },
  {
    name: "skip",
    title: "What do you leave out?",
    text: "Choose as many as you like.",
    multiple: true,
    choices: [
      { value: "meat", label: "Meat" },
      { value: "dairy", label: "Dairy" },
      { value: "nuts", label: "Nuts" },
      { value: "nothing", label: "Nothing, I eat it all" },
    ],
  },
  {
    name: "days",
    title: "How often do you cook?",
    choices: [
      { value: "1", label: "Once a week" },
      { value: "3", label: "Every other day" },
      { value: "7", label: "Every day" },
    ],
  },
].map((item) => ({ ...item, required: true }))

export default function Example() {
  const [done, setDone] = React.useState(false)

  if (done) {
    return (
      <div className="grid w-full max-w-md justify-items-center gap-4 text-center">
        <span aria-hidden className="text-6xl">🍳</span>
        <p role="status" className="text-2xl font-extrabold">Your cookbook is ready</p>
        <Button variant="outline" onClick={() => setDone(false)}>Start again</Button>
      </div>
    )
  }
  return (
    <Questionnaire
      items={items}
      className="max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        // new FormData(event.currentTarget).getAll("skip")
        setDone(true)
      }}
    >
      <QuestionnaireProgress />
      {items.map((item) => (
        <QuestionnaireItem key={item.name} name={item.name} multiple={item.multiple} required>
          <QuestionnaireTitle>{item.title}</QuestionnaireTitle>
          {item.text && <QuestionnaireDescription>{item.text}</QuestionnaireDescription>}
          <QuestionnaireChoices>
            {item.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
                {"text" in choice && (
                  <QuestionnaireChoiceDescription>{choice.text}</QuestionnaireChoiceDescription>
                )}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError>Choose an answer first.</QuestionnaireError>
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Finish</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}

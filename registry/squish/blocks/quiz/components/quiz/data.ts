/** The quiz. Swap this file for your own questions. */

export type Option = { name: string; emoji?: string }

type Base = {
  text: string
  /** A picture above the question. */
  emoji?: string
  /** Shown after answering. */
  fact: string
}

export type Question = Base &
  (
    | { type: "choose"; options: Option[]; answer: string }
    | { type: "several"; options: Option[]; answer: string[] }
    /** `unit` is an emoji, shown as many times as the number says. */
    | { type: "number"; min: number; max: number; unit: string; answer: number }
    /** `answer` holds the names in the right order. */
    | { type: "order"; options: Option[]; answer: string[]; from: string; to: string }
    | { type: "match"; pairs: { left: Option; right: string }[] }
  )

export const TITLE = "Wild guess"
export const INTRO = "Six questions about animals. How many do you get right the first time?"
export const HERO = ["🦊", "🐙", "🦩"]

export const QUESTIONS: Question[] = [
  {
    type: "choose",
    text: "Which of these is a mammal?",
    options: [
      { name: "Penguin", emoji: "🐧" },
      { name: "Crocodile", emoji: "🐊" },
      { name: "Dolphin", emoji: "🐬" },
      { name: "Shark", emoji: "🦈" },
    ],
    answer: "Dolphin",
    fact: "Dolphins breathe air and feed their young with milk.",
  },
  {
    type: "number",
    text: "How many hearts does an octopus have?",
    emoji: "🐙",
    min: 1,
    max: 9,
    unit: "❤️",
    answer: 3,
    fact: "Two pump blood through the gills, and one sends it to the rest of the body.",
  },
  {
    type: "match",
    text: "Match each animal with its baby",
    pairs: [
      { left: { name: "Fox", emoji: "🦊" }, right: "Kit" },
      { left: { name: "Owl", emoji: "🦉" }, right: "Owlet" },
      { left: { name: "Kangaroo", emoji: "🦘" }, right: "Joey" },
      { left: { name: "Swan", emoji: "🦢" }, right: "Cygnet" },
    ],
    fact: "A joey is about as big as a jelly bean when it is born.",
  },
  {
    type: "several",
    text: "Which of these lay eggs?",
    options: [
      { name: "Turtle", emoji: "🐢" },
      { name: "Bat", emoji: "🦇" },
      { name: "Frog", emoji: "🐸" },
      { name: "Butterfly", emoji: "🦋" },
      { name: "Koala", emoji: "🐨" },
      { name: "Penguin", emoji: "🐧" },
    ],
    answer: ["Turtle", "Frog", "Butterfly", "Penguin"],
    fact: "Bats and koalas are mammals, and give birth to live young.",
  },
  {
    type: "order",
    text: "Who is faster? Put them in order",
    options: [
      { name: "Cheetah", emoji: "🐆" },
      { name: "Tortoise", emoji: "🐢" },
      { name: "Elephant", emoji: "🐘" },
      { name: "Snail", emoji: "🐌" },
    ],
    answer: ["Snail", "Tortoise", "Elephant", "Cheetah"],
    from: "Slowest",
    to: "Fastest",
    fact: "A cheetah can reach about 100 km/h, but only for a short sprint.",
  },
  {
    type: "choose",
    text: "What do you call a group of flamingos?",
    emoji: "🦩",
    options: [
      { name: "A blush" },
      { name: "A ballet" },
      { name: "A parade" },
      { name: "A flamboyance" },
    ],
    answer: "A flamboyance",
    fact: "It suits them. The pink comes from the algae and shrimp they eat.",
  },
]

/** Someone's answer: names, or a number as text. */
export type Answer = string[]

export const firstAnswer = (question: Question): Answer =>
  question.type === "number"
    ? [String(Math.round((question.min + question.max) / 2))]
    : []

/** Whether there is enough of an answer to check. */
export function isComplete(question: Question, answer: Answer) {
  if (question.type === "order") return answer.length === question.answer.length
  if (question.type === "match") return answer.length === question.pairs.length
  return answer.length > 0
}

export function isRight(question: Question, answer: Answer) {
  switch (question.type) {
    case "choose":
    case "number":
      return answer[0] === String(question.answer)
    case "several":
      return (
        answer.length === question.answer.length &&
        question.answer.every((name) => answer.includes(name))
      )
    case "order":
      return question.answer.every((name, i) => name === answer[i])
    case "match":
      // Only pairs that fit are ever added.
      return isComplete(question, answer)
  }
}

export function solution(question: Question) {
  switch (question.type) {
    case "choose":
    case "number":
      return String(question.answer)
    case "several":
      return question.answer.join(", ")
    case "order":
      return question.answer.join(" → ")
    case "match":
      return question.pairs.map(({ left, right }) => `${left.name}: ${right}`).join(", ")
  }
}

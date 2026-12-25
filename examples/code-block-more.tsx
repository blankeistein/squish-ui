"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockFooter,
  CodeBlockLine,
} from "@/registry/squish/ui/code-block"
import { useHighlightedCode } from "@/registry/squish/ui/use-highlighted-code"

const code = `import random

ANIMALS = ["bear", "cat", "frog"]


def feed(animal, food="berries"):
    """Every animal eats, some of them twice."""
    portions = random.randint(1, 2)
    print(f"{animal} eats {portions} x {food}")
    return portions


total = 0
for animal in ANIMALS:
    total += feed(animal)

print("Portions today:", total)`

export default function Example() {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  const lines = useHighlightedCode(code, "python")

  return (
    <CodeBlock className="max-w-lg">
      <CodeBlockContent id={id} className={open ? undefined : "max-h-44 overflow-hidden mask-b-from-40%"}>
        {lines.map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
      <CodeBlockFooter className="justify-center">
        <Button
          size="sm"
          variant="secondary"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? "Show less" : "Show more"}
        </Button>
      </CodeBlockFooter>
    </CodeBlock>
  )
}

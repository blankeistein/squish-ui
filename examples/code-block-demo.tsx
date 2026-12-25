"use client"

import { FileCodeIcon } from "lucide-react"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/registry/squish/ui/code-block"
import { useHighlightedCode } from "@/registry/squish/ui/use-highlighted-code"

const code = `// Enough for four hungry people
export function pancakes(people = 4) {
  return {
    flour: people * 60,
    eggs: Math.ceil(people / 2),
    topping: "blueberries",
  }
}`

export default function Example() {
  const lines = useHighlightedCode(code, "ts")

  return (
    <CodeBlock className="max-w-lg">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCodeIcon />
          <span className="truncate">pancakes.ts</span>
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {lines.map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockLine,
} from "@/registry/squish/ui/code-block"
import { highlightCode } from "@/registry/squish/ui/highlighter"

const code = `.key:active {
  translate: 0 3px;
  translate: 0 5px;
  box-shadow: none;
}

.key { cursor: pointer }`
const variants = { 1: "removed", 2: "added", 6: "highlighted" } as Record<
  number,
  "removed" | "added" | "highlighted"
>

export default async function Example() {
  const lines = await highlightCode(code, "css")

  return (
    <CodeBlock className="max-w-lg">
      <CodeBlockContent lineNumbers startLine={12}>
        {lines.map((line, i) => (
          <CodeBlockLine key={i} variant={variants[i]}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

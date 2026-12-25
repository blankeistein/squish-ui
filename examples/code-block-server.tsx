import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockLine,
} from "@/registry/squish/ui/code-block"
import { highlightCode } from "@/registry/squish/ui/highlighter"

const code = `{
  "name": "tea-timer",
  "minutes": 4,
  "sounds": true
}`

export default async function Example() {
  const lines = await highlightCode(code, "json")

  return (
    <CodeBlock className="max-w-lg">
      <CodeBlockActions>
        <CodeBlockCopyButton value={code} />
      </CodeBlockActions>
      <CodeBlockContent>
        {lines.map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

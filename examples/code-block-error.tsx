import { XIcon } from "lucide-react"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/registry/squish/ui/code-block"

const output = `Error: The oven is still cold
    at bake (kitchen/oven.ts:42:11)
    at makeCookies (kitchen/cookies.ts:18:3), waiting for a temperature of 180 degrees`

export default function Example() {
  return (
    <CodeBlock variant="destructive" size="sm" className="max-w-lg">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <XIcon />
          npm run bake
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton size="xs" value={output}>Copy</CodeBlockCopyButton>
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap>{output}</CodeBlockContent>
    </CodeBlock>
  )
}

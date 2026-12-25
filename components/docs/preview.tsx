import { EXAMPLES, SNIPPET_CODE } from "@/lib/generated/code"

import { CodePanel } from "./code-panel"

const FRAME = "overflow-clip rounded-(--radius) border-2 border-border"

/** A running example with the code that made it. */
export async function Preview({ file }: { file: string }) {
  const example = EXAMPLES[file]
  const { default: Demo } = await example.load()

  return (
    <div className={FRAME}>
      <div className="flex min-h-56 items-center justify-center px-5 py-10 sm:px-10">
        <Demo />
      </div>
      <CodePanel code={example.code} html={example.html} className="border-t-2 border-border" />
    </div>
  )
}

export function Snippet({ name }: { name: string }) {
  const { code, html } = SNIPPET_CODE[name]
  return (
    <div className={FRAME}>
      <CodePanel code={code} html={html} />
    </div>
  )
}

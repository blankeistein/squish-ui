"use client"

import * as React from "react"

import { loadHighlighter } from "@/registry/squish/ui/highlighter"

type Highlighter = Awaited<ReturnType<typeof loadHighlighter>>
type State = Parameters<NonNullable<Highlighter>["highlight"]>[1]

/**
 * One React node per line, for `CodeBlockLine`. It is plain text until the
 * language has loaded. Code may grow while it is being written: only the new
 * lines are worked out.
 */
function useHighlightedCode(value: string, language: string) {
  // A newline at the end would show as an extra empty line.
  const code = value.endsWith("\n") ? value.slice(0, -1) : value
  const [loaded, setLoaded] = React.useState<{
    language: string
    highlighter: Highlighter
  }>()
  const highlighter =
    loaded?.language === language ? loaded.highlighter : undefined

  React.useEffect(() => {
    let cancelled = false
    loadHighlighter(language)
      .then((next) => {
        if (!cancelled) setLoaded({ language, highlighter: next })
      })
      // Without the language the code stays plain, which is still readable.
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [language])

  // The lines that are finished, and where the grammar was after them.
  const [done, setDone] = React.useState<{
    highlighter: Highlighter | undefined
    text: string
    lines: React.ReactNode[]
    state?: State
  }>({ highlighter: undefined, text: "", lines: [] })

  let next = done
  if (next.highlighter !== highlighter || !code.startsWith(next.text)) {
    next = { highlighter, text: "", lines: [] }
  }
  const end = code.lastIndexOf("\n") + 1
  if (highlighter && end > next.text.length) {
    const result = highlighter.highlight(
      code.slice(next.text.length, end - 1),
      next.state
    )
    next = {
      highlighter,
      text: code.slice(0, end),
      lines: [...next.lines, ...result.lines],
      state: result.state,
    }
  }
  if (next !== done) setDone(next)

  // The last line may still grow, so it is worked out every time.
  const tail = code.slice(end)
  return React.useMemo(
    () =>
      highlighter
        ? [...next.lines, highlighter.highlight(tail, next.state).lines[0]]
        : code.split("\n"),
    [code, highlighter, next, tail]
  )
}

export { useHighlightedCode }

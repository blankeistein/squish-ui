import * as React from "react"
import {
  createCssVariablesTheme,
  createHighlighterCore,
  type GrammarState,
  type HighlighterCore,
} from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"

/** Add the languages you need. Each one loads the first time it is used. */
const languages = {
  bash: () => import("shiki/langs/shellscript.mjs"),
  css: () => import("shiki/langs/css.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  markdown: () => import("shiki/langs/markdown.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
}

const aliases: Record<string, keyof typeof languages> = {
  js: "javascript",
  md: "markdown",
  py: "python",
  sh: "bash",
  shell: "bash",
  ts: "typescript",
  yml: "yaml",
  zsh: "bash",
}

// The colours are the --syntax-… variables that CodeBlock sets.
const theme = createCssVariablesTheme({
  name: "squish",
  variablePrefix: "--syntax-",
})

let shared: Promise<HighlighterCore> | undefined

/** Loads a language. Gives null for one that is not in the list. */
async function loadHighlighter(language: string) {
  const name = language.toLowerCase()
  const lang = Object.hasOwn(languages, name)
    ? (name as keyof typeof languages)
    : aliases[name]
  if (!lang) return null

  shared ??= createHighlighterCore({
    themes: [theme],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  })
  const shiki = await shared
  await shiki.loadLanguage(languages[lang])

  return {
    /**
     * One React node per line, and the state after the last line. Pass that
     * state back to continue where the code left off.
     */
    highlight(code: string, state?: GrammarState) {
      const { tokens } = shiki.codeToTokens(code, {
        lang,
        theme: "squish",
        grammarState: state,
      })
      return {
        lines: tokens.map((line) =>
          line.map(({ content, color }, index) => (
            <span key={index} style={{ color }}>
              {content}
            </span>
          ))
        ) as React.ReactNode[],
        state: shiki.getLastGrammarState(tokens),
      }
    },
  }
}

/** For a server component. The page then needs no highlighter of its own. */
async function highlightCode(
  code: string,
  language: string
): Promise<React.ReactNode[]> {
  const highlighter = await loadHighlighter(language)
  return highlighter?.highlight(code).lines ?? code.split("\n")
}

export { highlightCode, loadHighlighter }

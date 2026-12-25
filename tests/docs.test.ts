import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"

import { COMPONENTS } from "../lib/components"
import { DOCS } from "../lib/docs"
import { EXAMPLES, SNIPPET_CODE } from "../lib/generated/code"
import { publicCode, SNIPPETS } from "../lib/snippets"

const files = readdirSync("examples").map((file) => file.replace(/\.tsx$/, ""))
const shown = Object.values(DOCS).flatMap((doc) => doc.examples.map((example) => example.file))

test("every component has a docs page, and the other way round", () => {
  assert.deepEqual(Object.keys(DOCS).sort(), COMPONENTS.map((c) => c.name).sort())
})

test("every example is shown once, and exists", () => {
  assert.deepEqual([...shown].sort(), [...files].sort())
})

test("the code in the docs is up to date (npm run docs:build)", () => {
  assert.deepEqual(Object.keys(EXAMPLES).sort(), [...files].sort())
  for (const file of files)
    assert.equal(EXAMPLES[file].code, publicCode(readFileSync(`examples/${file}.tsx`, "utf8")), file)
  for (const [name, snippet] of Object.entries(SNIPPETS))
    assert.equal(SNIPPET_CODE[name]?.code, snippet.code, name)
})

test("documented parts and props exist in the source", () => {
  for (const [name, doc] of Object.entries(DOCS)) {
    const source = readFileSync(`registry/squish/ui/${name}.tsx`, "utf8")
    for (const prop of doc.props ?? []) {
      const part = prop.on.split(".")[0]
      assert.match(source, new RegExp(`\\b${part}\\b`), `${name}: ${prop.on}`)
    }
  }
})

test("section titles on a page are unique, since they become links", () => {
  for (const [name, doc] of Object.entries(DOCS)) {
    const titles = ["Installation", "Setup", "Props", ...doc.examples.map((e) => e.title)]
    assert.equal(new Set(titles).size, titles.length, name)
  }
})

import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { test } from "node:test"

const registry = JSON.parse(readFileSync("registry.json", "utf8"))

test("utilities nest at most one level, or the shadcn CLI mangles them", () => {
  const theme = registry.items.find((i: { name: string }) => i.name === "theme")
  for (const [utility, body] of Object.entries<Record<string, unknown>>(theme.css))
    for (const [selector, rules] of Object.entries(body))
      if (typeof rules === "object" && rules)
        for (const [key, value] of Object.entries(rules))
          assert.equal(typeof value, "string", `${utility} > ${selector} > ${key}`)
})

test("every registry file exists", () => {
  for (const item of registry.items)
    for (const file of item.files ?? []) assert.ok(existsSync(file.path), file.path)
})

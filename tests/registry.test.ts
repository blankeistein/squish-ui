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

test("focus outlines are visible despite outline-none", () => {
  // Tailwind v4: outline-none also turns off focus-visible:outline-3, unless
  // outline-solid turns the style back on.
  for (const item of registry.items)
    for (const { path } of item.files ?? []) {
      const source = readFileSync(path, "utf8")
      if (!source.includes("outline-none")) continue
      const count = (s: string) => source.split(s).length - 1
      assert.ok(count("focus-visible:outline-3") > 0, `${path} has no focus style`)
      assert.equal(count("focus-visible:outline-3"), count("focus-visible:outline-solid"), path)
    }
})

test("every registry file exists", () => {
  for (const item of registry.items)
    for (const file of item.files ?? []) assert.ok(existsSync(file.path), file.path)
})

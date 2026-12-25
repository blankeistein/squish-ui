import { BLOCKS } from "../../lib/blocks"
import { COMPONENTS } from "../../lib/components"
import { expect, test } from "./helpers"

const pages = [
  "/",
  "/examples",
  "/docs",
  "/docs/theming",
  "/docs/components",
  ...COMPONENTS.map(({ name }) => `/docs/components/${name}`),
  ...BLOCKS.map(({ name }) => `/examples/${name}`),
]

for (const path of pages) {
  test(`${path} fits the screen and has no errors`, async ({ page }) => {
    // The server's own HTML, before React takes over, must be right too.
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    const ids = await page.evaluate(() => Array.from(document.querySelectorAll("[id]"), (e) => e.id))
    expect(ids.filter((id, i) => ids.indexOf(id) !== i), "ids used twice").toEqual([])

    await page.waitForLoadState("networkidle")
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
    const tooWide = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(await tooWide(), "pixels wider than the screen").toBeLessThanOrEqual(0)

    // The frame around an example hides what does not fit.
    const cut = await page
      .locator("[data-preview]")
      .evaluateAll((all) => all.filter((e) => e.scrollWidth > e.clientWidth).map((e) => (e as HTMLElement).dataset.preview))
    expect(cut, "examples that are cut off").toEqual([])
  })
}

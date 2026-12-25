import { expect, open, test } from "./helpers"

test("a new colour and dark mode reach the page, and stay after a reload", async ({ page }) => {
  await open(page, "/docs/components/button")
  const button = page.getByRole("button", { name: "Get started" }).first()
  const root = page.locator("html")
  await expect(button).toHaveCSS("background-color", "rgb(255, 176, 31)")

  await page.getByRole("button", { name: "Theme colour" }).click()
  await page.getByRole("menuitemradio", { name: "Blueberry" }).click()
  await page.keyboard.press("Escape")
  await expect(button).toHaveCSS("background-color", "rgb(47, 107, 255)")
  await page.getByRole("button", { name: "Dark mode" }).click()
  await expect(root).toHaveClass(/dark/)

  const colour = await button.evaluate((e) => getComputedStyle(e).backgroundColor)
  await page.reload()
  await expect(root).toHaveClass(/dark/)
  await expect(button).toHaveCSS("background-color", colour)
})

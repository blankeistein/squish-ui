import { expect, open, test } from "./helpers"

test("a new colour and dark mode reach the page, and stay after a reload", async ({ page }) => {
  await open(page, "/docs/components/button")
  const button = page.getByRole("button", { name: "Get started" }).first()
  const root = page.locator("html")
  await expect(button).toHaveCSS("background-color", "rgb(255, 176, 31)")

  await page.getByRole("button", { name: "Theme colour" }).click()
  await page.getByRole("menuitemradio", { name: "Blueberry" }).first().click()
  await page.keyboard.press("Escape")
  await expect(button).toHaveCSS("background-color", "rgb(47, 107, 255)")
  await page.getByRole("button", { name: "Dark mode" }).click()
  await expect(root).toHaveClass(/dark/)

  const colour = await button.evaluate((e) => getComputedStyle(e).backgroundColor)
  await page.reload()
  await expect(root).toHaveClass(/dark/)
  await expect(button).toHaveCSS("background-color", colour)
})

test("a secondary colour can be picked, typed and made automatic again", async ({ page }) => {
  await open(page, "/docs/theming")
  const root = page.locator("html")
  const pop = () => root.evaluate((e) => getComputedStyle(e).getPropertyValue("--pop").trim())
  const automatic = await pop()

  await page.getByRole("button", { name: "Theme colour" }).click()
  await page.getByRole("menuitemradio", { name: "Raspberry" }).last().click()
  await page.keyboard.press("Escape")
  await expect.poll(pop).toBe("#e0245e")

  const field = page.getByRole("textbox", { name: "Secondary colour", exact: true })
  await expect(field).toHaveValue("#e0245e")
  await field.fill("#1fbf8f")
  await expect.poll(pop).toBe("#1fbf8f")
  await page.reload()
  await expect.poll(pop).toBe("#1fbf8f")

  await page.getByRole("button", { name: "Reset the secondary colour" }).click()
  await expect.poll(pop).toBe(automatic)
  await expect(page.getByRole("textbox", { name: "Main colour", exact: true })).toHaveValue("#ffb01f")
})

import { expect, open, test } from "./helpers"

test("chat: a message gets an answer", async ({ page, isMobile }) => {
  await open(page, "/examples/chat")
  if (isMobile) await page.locator("[data-chat=camping]").click()
  await page.getByRole("textbox", { name: /^Message to/ }).fill("Hello!")
  await page.getByRole("button", { name: "Send" }).click()
  const log = page.getByRole("log")
  await expect(log.getByText("Hello!")).toBeInViewport()
  await expect(log.getByText("I will bring earplugs")).toBeInViewport({ timeout: 15_000 })
})

test("quiz: a right answer says so", async ({ page }) => {
  await open(page, "/examples/quiz")
  await page.getByRole("button", { name: /start|play|go/i }).first().click()
  await page.getByText("Dolphin").click()
  await page.getByRole("button", { name: "Check" }).click()
  await expect(page.getByRole("button", { name: /continue|next/i })).toBeInViewport({ ratio: 1 })
})

test("dashboard: the orders page opens from the menu", async ({ page, isMobile }) => {
  await open(page, "/examples/dashboard")
  if (isMobile) await page.getByRole("button", { name: /sidebar|menu/i }).first().click()
  await page.getByRole("button", { name: /^Orders/ }).first().click()
  await expect(page.getByRole("heading", { level: 1, name: "Orders" })).toBeVisible()
})

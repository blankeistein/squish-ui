import { expect, open, test } from "./helpers"

test("the search finds a component and goes there", async ({ page }) => {
  await open(page, "/docs")
  await page.getByRole("banner").getByRole("button", { name: /^Search/ }).click()
  const dialog = page.getByRole("dialog", { name: "Search" })
  const input = dialog.getByRole("combobox")
  await expect(input).toBeFocused()
  await expect(dialog).toBeInViewport({ ratio: 1 })

  await input.fill("tombol")
  await expect(dialog.getByRole("option").first()).toContainText("Button")
  await input.fill("snackbar")
  await expect(dialog.getByRole("option").first()).toContainText("Toast")
  await input.press("Enter")
  await expect(page).toHaveURL(/\/docs\/components\/toast$/)
  await expect(page.getByRole("heading", { level: 1, name: "Toast" })).toBeVisible()
  await expect(dialog).toBeHidden()

  // It starts empty the next time.
  await page.keyboard.press("/")
  await expect(input).toHaveValue("")
  await input.fill("xyzzy")
  await expect(dialog.getByText("Nothing found")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
})

test("its keys do not get in the way", async ({ page, isMobile }) => {
  test.skip(isMobile, "needs a keyboard")
  const search = page.getByRole("dialog", { name: "Search" })
  await open(page, "/")
  await page.keyboard.press("Control+k")
  await expect(search).toBeVisible()
  await page.keyboard.press("Control+k")
  await expect(search).toBeHidden()

  // A slash that you type somewhere is just a slash.
  await open(page, "/docs/components/input")
  const field = page.getByRole("main").getByRole("textbox").first()
  await field.fill("")
  await field.press("/")
  await expect(field).toHaveValue("/")
  await expect(search).toBeHidden()

  // The example of Command has the same shortcut, and goes first.
  await open(page, "/docs/components/command")
  await page.keyboard.press("Control+k")
  await expect(page.getByRole("dialog", { name: "Command menu" })).toBeVisible()
  await expect(search).toBeHidden()
})

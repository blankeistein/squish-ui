import { centre, expect, open, pointer, test } from "./helpers"

test("a dialog keeps the focus inside and gives it back", async ({ page }) => {
  await open(page, "/docs/components/dialog")
  const trigger = page.getByRole("button", { name: "Rename board" }).first()
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Rename board" })
  await expect(dialog).toBeInViewport({ ratio: 1 })

  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab")
    await expect(dialog.locator(":focus")).toHaveCount(1)
  }
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("a dialog closes with its buttons and by pressing beside it", async ({ page }) => {
  await open(page, "/docs/components/dialog")
  const trigger = page.getByRole("button", { name: "Rename board" }).first()
  const dialog = page.getByRole("dialog", { name: "Rename board" })

  await trigger.click()
  await dialog.getByRole("button", { name: "Save" }).click()
  await expect(dialog).toBeHidden()

  await trigger.click()
  await expect(dialog).toBeVisible()
  await page.mouse.click(5, 5)
  await expect(dialog).toBeHidden()
})

test("the date picker is a bottom sheet on a phone, and floats on a computer", async ({
  page,
  isMobile,
}) => {
  await open(page, "/docs/components/date-picker")
  const field = page.getByLabel("Party on").first()
  await field.click()
  const calendar = page.getByRole("dialog").filter({ has: page.getByRole("grid") })
  await expect(calendar).toBeVisible()

  const { width, height } = page.viewportSize()!
  const box = async () => (await calendar.boundingBox())!
  if (isMobile) {
    await expect.poll(async () => Math.round((await box()).y + (await box()).height)).toBeGreaterThanOrEqual(height)
    expect((await box()).width).toBeGreaterThan(width * 0.9)
  } else {
    expect((await box()).width).toBeLessThan(width / 2)
  }

  await calendar.getByRole("gridcell").getByRole("button", { name: /15/ }).first().click()
  if (isMobile) await calendar.getByRole("button", { name: "Done" }).click()
  await expect(calendar).toBeHidden()
  await expect(field).toContainText("15")
})

test("a drawer follows the finger and closes with a swipe down", async ({ page }) => {
  await open(page, "/docs/components/drawer")
  await page.getByRole("button", { name: "Set a goal" }).first().click()
  const drawer = page.getByRole("dialog", { name: "Water goal" })
  await expect(drawer).toBeVisible()
  // Wait until it has stopped sliding in.
  let y = -1
  await expect.poll(async () => {
    const before = y
    y = (await drawer.boundingBox())!.y
    return y === before
  }).toBe(true)

  const from = await centre(drawer.locator("[data-slot=drawer-swipe-handle]"))
  const finger = await pointer(page)
  await finger.down(from)
  await finger.move({ x: from.x, y: from.y + 120 })
  expect((await drawer.boundingBox())!.y).toBeGreaterThan(y + 60)
  await finger.move({ x: from.x, y: page.viewportSize()!.height - 5 })
  await finger.up()
  await expect(drawer).toBeHidden()
})

test("a select picks with a press and with the keyboard", async ({ page }) => {
  await open(page, "/docs/components/select")
  const select = page.getByRole("combobox", { name: "City" }).first()
  await select.click()
  await page.getByRole("option", { name: "Kyoto" }).click()
  await expect(select).toContainText("Kyoto")
  await expect(page.getByRole("listbox")).toBeHidden()

  await select.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("option", { name: "Kyoto" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(select).toContainText("Oslo")
})

test("a combobox filters while typing", async ({ page }) => {
  await open(page, "/docs/components/combobox")
  const input = page.getByRole("combobox", { name: "City" }).first()
  await input.fill("li")
  await expect(page.getByRole("option")).toHaveText(["Berlin", "Lisbon", "Lima"])
  await page.getByRole("option", { name: "Lisbon" }).click()
  await expect(input).toHaveValue("Lisbon")
})

test("a toast shows up inside the screen and can be closed", async ({ page }) => {
  await open(page, "/docs/components/toast")
  await page.getByRole("button", { name: "Save", exact: true }).first().click()
  const toast = page.locator("[data-slot=toast]").filter({ hasText: "Changes saved" })
  await expect(toast).toBeInViewport({ ratio: 1 })
  await toast.locator("[data-slot=toast-close]").click()
  await expect(toast).toHaveCount(0)
})

import { expect, open, pointer, test } from "./helpers"

test("a number field counts, runs while held, and stops at its limits", async ({ page }) => {
  await open(page, "/docs/components/number-field")
  const example = page.locator("[data-preview=number-field-demo]")
  const field = example.getByLabel("How many cookies?")
  const more = example.getByRole("button", { name: "Increase" })
  await more.click()
  await expect(field).toHaveValue("4")

  const box = (await more.boundingBox())!
  const finger = await pointer(page)
  await finger.down({ x: box.x + box.width / 2, y: box.y + box.height / 2 })
  await expect(field).toHaveValue("24")
  await finger.up()
  await expect(more).toBeDisabled()

  await example.getByRole("button", { name: "Decrease" }).click()
  await expect(field).toHaveValue("23")
  await field.fill("99")
  await field.blur()
  await expect(field).toHaveValue("24")
})

test("a rating follows the finger and the arrow keys", async ({ page }) => {
  await open(page, "/docs/components/rating")
  const example = page.locator("[data-preview=rating-demo]")
  const rating = example.getByRole("slider", { name: "How was the pie?" })
  const box = (await example.locator("[data-slot=rating]").boundingBox())!
  const star = (n: number) => ({ x: box.x + (box.width * (n - 0.5)) / 5, y: box.y + box.height / 2 })

  const finger = await pointer(page)
  await finger.down(star(2))
  await expect(rating).toHaveValue("2")
  await finger.move(star(5))
  await expect(rating).toHaveValue("5")
  await finger.up()
  await expect(example.getByText("Best pie ever!")).toBeVisible()

  await rating.press("ArrowLeft")
  await expect(rating).toHaveValue("4")
  await rating.press("Home")
  await expect(rating).toHaveValue("0")
})

test("a file upload checks the files, and shows how far they are", async ({ page }) => {
  await open(page, "/docs/components/file-upload")
  const example = page.locator("[data-preview=file-upload-demo]")
  const picker = page.waitForEvent("filechooser")
  await example.getByRole("button", { name: /Add your recipes/ }).click()
  await (await picker).setFiles([
    { name: "pie.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(1_200_000) },
    { name: "song.mp3", mimeType: "audio/mpeg", buffer: Buffer.alloc(10) },
  ])
  const files = example.getByRole("listitem")
  await expect(files).toHaveCount(2)
  await expect(files.nth(1)).toContainText("Not a photo or PDF")
  await expect(files.first().getByRole("progressbar")).toBeVisible()
  await expect(files.first()).toContainText("1.2 MB", { timeout: 9000 })
  await example.getByRole("button", { name: "Remove song.mp3" }).click()
  await expect(files).toHaveCount(1)

  // Dropped files are checked in the same way.
  const dropped = await page.evaluateHandle(() => {
    const data = new DataTransfer()
    data.items.add(new File(["cake"], "cake.png", { type: "image/png" }))
    data.items.add(new File(["notes"], "notes.txt", { type: "text/plain" }))
    return data
  })
  await example.locator("[data-slot=file-upload]").dispatchEvent("drop", { dataTransfer: dropped })
  await expect(files).toHaveCount(3)
  await expect(files.nth(2)).toContainText("Not a photo or PDF")
})

test("a chest opens once, and tells what is inside", async ({ page }) => {
  await open(page, "/docs/components/reward-chest")
  const example = page.locator("[data-preview=reward-chest-demo]")
  const chest = example.getByRole("button", { name: "Open the chest" })
  await expect(chest).toHaveAttribute("aria-expanded", "false")
  await chest.click()
  await expect(chest).toHaveAttribute("aria-expanded", "true")
  await expect(example.getByRole("status")).toContainText("+50 gems")
  // The confetti cleans up after itself.
  const confetti = page.locator("[data-slot=confetti]")
  await expect(confetti).toHaveCount(1)
  await expect(confetti).toHaveCount(0, { timeout: 9000 })
  await example.getByRole("button", { name: "Close it again" }).click()
  await expect(example.getByRole("status")).toBeEmpty()
})

test("today joins the streak", async ({ page }) => {
  await open(page, "/docs/components/streak")
  const example = page.locator("[data-preview=streak-demo]")
  await expect(example.getByText("11", { exact: true })).toBeVisible()
  await example.getByRole("button", { name: /Finish/ }).click()
  await expect(example.getByText("12", { exact: true })).toBeVisible()
  await expect(example.getByText("Friday, done")).toHaveCount(1)
})

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`confetti shows up with motion set to ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    await open(page, "/docs/components/confetti")
    await page.getByRole("button", { name: "I did it!" }).click()
    const drawn = () =>
      page.evaluate(() => {
        const canvas = document.querySelector<HTMLCanvasElement>("[data-slot=confetti]")
        if (!canvas) return 0
        // Reads a copy, because a browser warns about reading the same canvas often.
        const copy = document.createElement("canvas")
        copy.width = canvas.width
        copy.height = canvas.height
        const context = copy.getContext("2d", { willReadFrequently: true })!
        context.drawImage(canvas, 0, 0)
        const { data } = context.getImageData(0, 0, copy.width, copy.height)
        return data.filter((value, index) => index % 4 === 3 && value > 0).length
      })
    await expect.poll(drawn).toBeGreaterThan(1000)
    await expect(page.locator("[data-slot=confetti]")).toHaveCount(0, { timeout: 9000 })
  })
}

test("a colour picker follows the finger, the keyboard and a hex code", async ({ page, isMobile }) => {
  await open(page, "/docs/components/color-picker")
  const field = page.locator("[data-preview=color-picker-demo]").getByLabel("Bedroom wall")
  await expect(field).toHaveText("#1fbf8f")
  await field.click()
  const dialog = page.getByRole("dialog", { name: "Pick a colour" })
  await expect(dialog).toBeVisible()
  const hex = dialog.getByLabel("Hex code")

  // The top right corner is the brightest colour there is, and the bottom is black.
  const area = dialog.locator("[data-slot=color-area]")
  const still = async () => {
    const before = await area.boundingBox()
    await page.waitForTimeout(80)
    return JSON.stringify(before) === JSON.stringify(await area.boundingBox())
  }
  await expect.poll(still).toBe(true)
  const box = (await area.boundingBox())!
  const finger = await pointer(page)
  await finger.down({ x: box.x + 60, y: box.y + 60 })
  await finger.move({ x: box.x + box.width - 5, y: box.y + 40 })
  await finger.move({ x: box.x + box.width + 30, y: box.y - 10 })
  await expect(hex).toHaveValue("#00ffb3")
  await finger.move({ x: box.x + box.width / 2, y: box.y + box.height + 20 })
  await expect(hex).toHaveValue("#000000")
  // Back up again, black has not forgotten the hue. The sheet did not move along.
  await finger.move({ x: box.x + box.width + 30, y: box.y - 10 })
  await expect(hex).toHaveValue("#00ffb3")
  await finger.up()
  expect((await area.boundingBox())!.y).toBe(box.y)

  await dialog.getByRole("slider", { name: "Hue" }).press("Home")
  await expect(hex).toHaveValue("#ff0000")
  const saturation = dialog.getByRole("slider", { name: "Saturation" })
  await saturation.press("Shift+ArrowLeft")
  await saturation.press("Shift+ArrowDown")
  await expect(hex).toHaveValue("#e61717")
  await expect(dialog.getByRole("slider", { name: "Brightness" })).toHaveValue("90")

  await hex.fill("not a colour")
  await expect(hex).toHaveAttribute("aria-invalid", "true")
  await hex.fill("#0f8")
  await expect(field).toHaveText("#00ff88")
  await dialog.getByRole("button", { name: "Grape" }).click()
  await expect(dialog.getByRole("button", { name: "Grape" })).toHaveAttribute("aria-pressed", "true")

  if (isMobile) await dialog.getByRole("button", { name: "Done" }).click()
  else await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(field).toHaveText("#8b4dff")
})

test("a hex code keeps its hash in front when the page reads from the right", async ({ page }) => {
  await open(page, "/docs/components/color-picker")
  await page.evaluate(() => (document.documentElement.dir = "rtl"))
  const field = page.locator("[data-preview=color-picker-demo]").getByLabel("Bedroom wall")
  const hashFirst = () => field.locator("bdi").evaluate((element) => {
    const text = element.firstChild!
    const left = (at: number) => {
      const range = document.createRange()
      range.setStart(text, at)
      range.setEnd(text, at + 1)
      return range.getBoundingClientRect().left
    }
    text.nodeValue = "#ffb01f"
    return left(0) < left(1)
  })
  // On a phone the field is replaced once the page knows that it is one.
  await expect.poll(hashFirst).toBe(true)
})

import { centre, expect, open, pointer, test } from "./helpers"

test("the thumb follows the pointer, stays down, then springs back", async ({ page }) => {
  await open(page, "/docs/components/slider")
  const slider = page.getByRole("slider", { name: "Volume" }).first()
  const thumb = page.locator("[data-slot=slider-thumb] > span").first()
  const track = page.locator("[data-slot=slider-track]").first()
  await expect(slider).toHaveValue("40")
  const rest = (await thumb.boundingBox())!

  const finger = await pointer(page)
  const from = await centre(thumb)
  const box = (await track.boundingBox())!
  await finger.down(from)
  await finger.move({ x: box.x + box.width * 0.8, y: from.y })
  await expect.poll(async () => Number(await slider.inputValue())).toBeGreaterThan(70)
  expect(Number(await slider.inputValue())).toBeLessThan(90)
  await expect.poll(async () => (await thumb.boundingBox())!.y).toBeGreaterThan(rest.y + 3)

  // Let go far away from the slider.
  await finger.move({ x: box.x + box.width * 0.8, y: from.y + 150 })
  await finger.up()
  await expect.poll(async () => Math.abs((await thumb.boundingBox())!.y - rest.y)).toBeLessThan(0.6)
})

test("the arrow keys move it", async ({ page }) => {
  await open(page, "/docs/components/slider")
  const slider = page.getByRole("slider", { name: "Volume" }).first()
  await slider.focus()
  await page.keyboard.press("ArrowRight")
  await expect(slider).toHaveValue("41")
  await page.keyboard.press("End")
  await expect(slider).toHaveValue("100")
})

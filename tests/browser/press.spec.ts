import { centre, expect, open, pointer, test } from "./helpers"

test("a button drops at once and springs back", async ({ page }) => {
  await open(page, "/docs/components/button")
  const button = page.getByRole("button", { name: "Get started" }).first()
  const finger = await pointer(page)
  const depth = await button.evaluate((e) => getComputedStyle(e).getPropertyValue("--depth"))

  await finger.down(await centre(button))
  // Not a retrying check: the press may not take any time to show.
  expect(await button.evaluate((e) => getComputedStyle(e).translate)).toBe(`0px ${depth.trim()}`)

  await finger.up()
  await expect(button).toHaveCSS("translate", "none")
})

test("a quick tap still shows the press", async ({ page }) => {
  await open(page, "/docs/components/button")
  const button = page.getByRole("button", { name: "Get started" }).first()
  const at = await centre(button)
  await button.evaluate((element) => {
    let start = 0
    new MutationObserver(() => {
      if (element.dataset.press === "down") start = performance.now()
      else element.dataset.pressed = String(performance.now() - start)
    }).observe(element, { attributeFilter: ["data-press"] })
  })

  const finger = await pointer(page)
  await finger.down(at)
  await finger.up()
  await expect(button).toHaveAttribute("data-pressed", /./)
  expect(Number(await button.getAttribute("data-pressed"))).toBeGreaterThan(80)
})

test("a button lets go when the finger scrolls the page", async ({ page, isMobile }) => {
  test.skip(!isMobile, "only touch scrolls by dragging")
  await open(page, "/docs/components/button")
  const button = page.getByRole("button", { name: "Get started" }).first()
  const at = await centre(button)
  const finger = await pointer(page)

  await finger.down(at)
  await expect(button).toHaveAttribute("data-press", "down")
  await finger.move({ x: at.x, y: at.y - 200 })
  await expect(button).toHaveAttribute("data-press", "")
  await finger.up()
})

test("a disabled button stays up", async ({ page }) => {
  await open(page, "/docs/components/toggle")
  const button = page.locator("main [data-slot=toggle][data-disabled]").first()
  const finger = await pointer(page)
  await finger.down(await centre(button))
  expect(await button.evaluate((e) => getComputedStyle(e).translate)).toBe("none")
  await finger.up()
})

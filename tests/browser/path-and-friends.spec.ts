import { expect, open, pointer, test } from "./helpers"

test("a lesson path opens the next level when one is finished", async ({ page }) => {
  await open(page, "/docs/components/lesson-path")
  const example = page.locator("[data-preview=lesson-path-demo]")
  await expect(example.getByRole("button", { name: "The filling, locked" })).toBeVisible()
  for (let lesson = 0; lesson < 3; lesson++) {
    await example.getByRole("button", { name: "Rolling out, up next" }).click()
    await page.getByRole("button", { name: "Start", exact: true }).click()
    await expect(page.locator("[data-slot=popover-content]")).toHaveCount(0)
  }
  await expect(example.getByRole("button", { name: "Rolling out, done" })).toBeVisible()
  await expect(example.getByRole("button", { name: "The filling, up next" })).toBeVisible()
})

test("a progress ring tells how far it is, and only closes at the end", async ({ page }) => {
  await open(page, "/docs/components/progress-ring")
  const example = page.locator("[data-preview=progress-ring-demo]")
  const ring = example.getByRole("progressbar", { name: "Goal for today" })
  await expect(ring).toHaveAttribute("aria-valuenow", "10")
  await example.getByRole("button").click()
  await example.getByRole("button").click()
  await expect(ring).toHaveAttribute("aria-valuenow", "20")
  await expect(ring.locator("g circle").first()).toHaveCSS("stroke-dasharray", /^100(px)?, 200/)

  const almost = page.getByRole("progressbar", { name: "Health" }).locator("g circle").first()
  expect(parseFloat(await almost.evaluate((el) => el.style.strokeDasharray))).toBeLessThan(93)
})

test("a stepper goes back to a step that is done", async ({ page }) => {
  await open(page, "/docs/components/stepper")
  const example = page.locator("[data-preview=stepper-demo]")
  await expect(example.locator("[aria-current=step]")).toContainText("Address")
  await expect(example.getByRole("list").getByRole("button")).toHaveCount(1)
  await example.getByRole("button", { name: "Choose a pie" }).click()
  await expect(example.locator("[aria-current=step]")).toContainText("Choose a pie")
  await expect(example.getByRole("list").getByRole("button")).toHaveCount(0)
})

test("a time picker listens to a press, the keyboard and a spin", async ({ page }) => {
  await open(page, "/docs/components/time-picker")
  const field = page.locator("[data-preview=time-picker-demo] [data-slot=time-picker-trigger]")
  await expect(field).toHaveText("7:30 PM")
  await field.click()
  const chosen = (name: string) =>
    page.getByRole("listbox", { name }).getByRole("option", { selected: true })

  await page.getByRole("option", { name: "9", exact: true }).click()
  await expect(chosen("Hour")).toHaveText("9")
  await page.getByRole("listbox", { name: "Minute" }).focus()
  await page.keyboard.type("45")
  await expect(chosen("Minute")).toHaveText("45")
  await page.getByRole("listbox", { name: "AM or PM" }).press("ArrowUp")
  await expect(field).toHaveText("9:45 AM")

  // Wait until the wheel stands still, then spin it like a finger would.
  const hours = page.getByRole("listbox", { name: "Hour" })
  const row = await hours.getByRole("option").first().evaluate((el) => (el as HTMLElement).offsetHeight)
  await expect.poll(() => hours.evaluate((el) => el.scrollTop)).toBe(row * 9)
  await hours.dispatchEvent("pointerdown")
  await hours.evaluate((el, top) => el.scrollTo({ top, behavior: "smooth" }), row * 4)
  await expect(chosen("Hour")).toHaveText("4")
  await page.getByRole("button", { name: "Done" }).click()
  await expect(page.getByRole("listbox")).toHaveCount(0)
  await expect(field).toHaveText("4:45 AM")
})

test("a time picker takes the time it shows, in the language you give it", async ({ page }) => {
  await open(page, "/docs/components/time-picker")
  const example = page.locator("[data-preview=time-picker-24h]")
  const field = example.getByRole("button", { name: "Jam pengingat" })
  await expect(field).toHaveText("Pilih jam")
  await field.click()
  await expect(page.getByRole("listbox")).toHaveCount(2)
  await page.getByRole("button", { name: "Selesai" }).click()
  await expect(field).toHaveText("09.00")
})

test("a tour lights up one thing after another", async ({ page }) => {
  await open(page, "/docs/components/tour")
  const example = page.locator("[data-preview=tour-demo]")
  await example.getByRole("button", { name: "Show me around" }).click()
  const card = page.getByRole("dialog")
  await expect(card).toContainText("Welcome!")
  // A click next to it does not end it.
  await page.mouse.click(5, 5)
  await expect(card).toBeVisible()

  for (const [title, target] of [
    ["Your streak", "[data-slot=badge]"],
    ["Your hearts", "[data-slot=badge] >> nth=1"],
    ["Your goal", "[data-slot=progress]"],
  ]) {
    await page.keyboard.press("Enter")
    await expect(card).toContainText(title)
    await expect
      .poll(async () => {
        const [light, thing, box] = await Promise.all([
          page.locator("[data-slot=tour-light]").boundingBox(),
          example.locator(target).first().boundingBox(),
          card.boundingBox(),
        ])
        const inside =
          light!.x <= thing!.x &&
          light!.y <= thing!.y &&
          light!.x + light!.width >= thing!.x + thing!.width &&
          light!.y + light!.height >= thing!.y + thing!.height
        const below = box!.y - light!.y - light!.height
        return inside && below > 4 && below < 24
      })
      .toBe(true)
  }
  await page.getByRole("button", { name: "Got it" }).click()
  await expect(card).toHaveCount(0)

  await example.getByRole("button", { name: "Show me around" }).click()
  await expect(card).toContainText("Welcome!")
  await page.keyboard.press("Escape")
  await expect(card).toHaveCount(0)
})

test("an audio player plays, jumps, and stops the other one", async ({ page }) => {
  await open(page, "/docs/components/audio-player")
  const big = page.locator("[data-preview=audio-player-demo]")
  const small = page.locator("[data-preview=audio-player-small]")
  const position = big.getByRole("slider", { name: "Position" })
  await expect(big.getByText("0:32")).toBeVisible()
  await big.getByRole("button", { name: "Play" }).click()
  await expect(big.getByRole("button", { name: "Pause" })).toBeVisible()
  await big.getByRole("button", { name: "Forward 10 seconds" }).click()
  await expect.poll(async () => Number(await position.inputValue())).toBeGreaterThanOrEqual(10)
  await big.getByRole("button", { name: "Speed: 1×" }).click()
  expect(await big.locator("audio").evaluate((el: HTMLAudioElement) => el.playbackRate)).toBe(1.25)

  await small.getByRole("button", { name: "Play" }).first().click()
  await expect(small.getByRole("button", { name: "Pause" })).toHaveCount(1)
  await expect(big.getByRole("button", { name: "Play" })).toBeVisible()
})

test("a list is put in order by dragging and with the arrow keys", async ({ page }) => {
  await open(page, "/docs/components/sortable-list")
  const example = page.locator("[data-preview=sortable-list-demo]")
  const rows = example.getByRole("listitem")
  const bake = example.getByRole("button", { name: "Move Bake for 45 minutes" })
  await bake.scrollIntoViewIfNeeded()
  const from = (await bake.boundingBox())!
  const to = (await rows.nth(2).boundingBox())!
  const x = from.x + from.width / 2
  const y = from.y + from.height / 2

  const finger = await pointer(page)
  await finger.down({ x, y })
  await finger.move({ x, y: to.y + to.height / 2 })
  await expect(rows.nth(1)).toHaveCSS("translate", /^0px -/)
  await finger.up()
  await expect(rows.nth(2)).toContainText("Bake")

  await bake.press("ArrowDown")
  await expect(rows.nth(3)).toContainText("Bake")
  await expect(bake).toBeFocused()
  await expect(example.getByRole("status")).toHaveText("Bake for 45 minutes, now 4 of 4")
  await bake.press("Home")
  await expect(rows.first()).toContainText("Bake")

  // Escape puts it back.
  await finger.down({ x, y })
  await finger.move({ x, y: y + 130 })
  await expect(rows.nth(1)).toHaveCSS("translate", /^0px -/)
  await page.keyboard.press("Escape")
  await finger.up()
  await expect(rows.first()).toContainText("Bake")
  await expect(rows.nth(1)).toHaveCSS("translate", "none")
})

test("a leaderboard puts you higher when you earn points", async ({ page }) => {
  await open(page, "/docs/components/leaderboard")
  const example = page.locator("[data-preview=leaderboard-demo]")
  const you = example.locator("[aria-current=true]")
  await expect(you).toContainText("4")
  await example.getByRole("button", { name: "Earn 40 XP" }).click()
  await expect(you.locator("[data-slot=leaderboard-rank]")).toHaveText("3")
  await expect(you.getByRole("img", { name: "up" })).toBeVisible()
})

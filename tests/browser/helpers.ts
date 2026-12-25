import { test as base, expect, type Locator, type Page } from "@playwright/test"

/** Like the normal `test`, but a page with an error in its console fails. */
export const test = base.extend<{ noErrors: void }>({
  noErrors: [
    async ({ page }, use) => {
      const errors: string[] = []
      page.on("pageerror", (error) => errors.push(error.message))
      page.on("console", (message) => {
        if (["error", "warning"].includes(message.type())) errors.push(message.text())
      })
      await use()
      expect(errors, "errors in the console").toEqual([])
    },
    { auto: true },
  ],
})

export { expect }

/** Opens a page and waits until React has taken over. */
export async function open(page: Page, path: string) {
  await page.goto(path)
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll("button")).some((button) =>
      Object.keys(button).some((key) => key.startsWith("__reactProps"))
    )
  )
}

type Point = { x: number; y: number }

/** One finger on a phone, the mouse on a computer. */
export async function pointer(page: Page) {
  if (!(await page.evaluate(() => navigator.maxTouchPoints > 0))) {
    return {
      down: async (at: Point) => {
        await page.mouse.move(at.x, at.y)
        await page.mouse.down()
      },
      move: (to: Point) => page.mouse.move(to.x, to.y, { steps: 8 }),
      up: () => page.mouse.up(),
    }
  }

  const client = await page.context().newCDPSession(page)
  let last: Point = { x: 0, y: 0 }
  const send = (type: "touchStart" | "touchMove" | "touchEnd", touchPoints: Point[]) =>
    client.send("Input.dispatchTouchEvent", { type, touchPoints })
  return {
    down: async (at: Point) => {
      last = at
      await send("touchStart", [at])
    },
    move: async (to: Point) => {
      const from = last
      for (let step = 1; step <= 8; step++) {
        last = {
          x: from.x + ((to.x - from.x) * step) / 8,
          y: from.y + ((to.y - from.y) * step) / 8,
        }
        await send("touchMove", [last])
      }
    },
    up: () => send("touchEnd", []),
  }
}

export async function centre(locator: Locator): Promise<Point> {
  await locator.scrollIntoViewIfNeeded()
  const box = (await locator.boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

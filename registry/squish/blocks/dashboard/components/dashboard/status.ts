import type { Status } from "./data"

export const STATUS_COLORS = {
  New: "pop",
  Baking: "warning",
  Ready: "success",
  "Picked up": "outline",
} as const satisfies Record<Status, string>

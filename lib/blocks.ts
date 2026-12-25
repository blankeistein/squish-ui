/** Whole pages made of the components. Each is a folder in registry/squish/blocks. */
export const BLOCKS = [
  {
    name: "dashboard",
    title: "Dashboard",
    summary: "A bakery that keeps up with its orders, its sales and its menu.",
    parts: ["sidebar", "data-table", "chart", "item", "progress", "dialog", "toast"],
  },
] as const

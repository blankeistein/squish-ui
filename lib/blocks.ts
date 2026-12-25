/** Whole pages made of the components. Each is a folder in registry/squish/blocks. */
export const BLOCKS = [
  {
    name: "dashboard",
    title: "Dashboard",
    summary: "A bakery that keeps up with its orders, its sales and its menu.",
    parts: ["sidebar", "data-table", "chart", "item", "progress", "dialog", "toast"],
  },
  {
    name: "quiz",
    title: "Quiz",
    summary: "Five kinds of questions, a streak to keep, and what you miss comes back at the end.",
    parts: ["radio-card", "toggle", "slider", "progress", "badge", "kbd", "alert-dialog"],
  },
  {
    name: "chat",
    title: "Chat",
    summary: "Friends, a group and a pizza place. Write to them, and they write back.",
    parts: ["message", "bubble", "message-scroller", "attachment", "marker", "input-group", "context-menu"],
  },
] as const

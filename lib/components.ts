/** Every component in the library: the registry, the docs and the site read this. */
export const COMPONENTS = [
  { name: "accordion", title: "Accordion", group: "Display", summary: "Cards that drop open when you press their title." },
  { name: "alert", title: "Alert", group: "Feedback", summary: "A message that stays on the page." },
  { name: "alert-dialog", title: "Alert Dialog", group: "Overlays", summary: "A question that needs an answer first." },
  { name: "avatar", title: "Avatar", group: "Display", summary: "A face or initials, alone or in a group." },
  { name: "badge", title: "Badge", group: "Display", summary: "A flat label, so it never looks pressable." },
  { name: "button", title: "Button", group: "Actions", summary: "A keycap that drops and springs back." },
  { name: "card", title: "Card", group: "Display", summary: "A raised surface with a solid edge." },
  { name: "checkbox", title: "Checkbox", group: "Forms", summary: "A small key that stays pushed in when ticked." },
  { name: "dialog", title: "Dialog", group: "Overlays", summary: "A card that bounces in over the page." },
  { name: "dropdown-menu", title: "Dropdown Menu", group: "Actions", summary: "Actions and options behind one key." },
  { name: "empty", title: "Empty", group: "Feedback", summary: "What to show when there is nothing yet." },
  { name: "field", title: "Field", group: "Forms", summary: "Label, help and error around any control." },
  { name: "input", title: "Input", group: "Forms", summary: "A sunken field, the opposite of a button." },
  { name: "label", title: "Label", group: "Forms", summary: "Names a control, and focuses it when pressed." },
  { name: "progress", title: "Progress", group: "Feedback", summary: "A chunky bar with a springy fill." },
  { name: "radio-card", title: "Radio Card", group: "Forms", summary: "Large choices that stay pushed in." },
  { name: "radio-group", title: "Radio Group", group: "Forms", summary: "Small round keys, one choice at a time." },
  { name: "select", title: "Select", group: "Forms", summary: "A key that stays down while its list is open." },
  { name: "skeleton", title: "Skeleton", group: "Feedback", summary: "Placeholder shapes while content loads." },
  { name: "slider", title: "Slider", group: "Forms", summary: "A small key that drops while you drag it." },
  { name: "spinner", title: "Spinner", group: "Feedback", summary: "Three dots that hop while you wait." },
  { name: "switch", title: "Switch", group: "Forms", summary: "A sliding keycap that stretches while held." },
  { name: "tabs", title: "Tabs", group: "Display", summary: "One keycap slides under the active label." },
  { name: "textarea", title: "Textarea", group: "Forms", summary: "A sunken field that grows as you type." },
  { name: "toast", title: "Toast", group: "Feedback", summary: "Stacking messages with status, action and swipe." },
  { name: "toggle", title: "Toggle", group: "Actions", summary: "A key that stays down until you press it again." },
  { name: "toggle-group", title: "Toggle Group", group: "Actions", summary: "A row of keys for one or several choices." },
  { name: "tooltip", title: "Tooltip", group: "Overlays", summary: "A flat label that pops up next to a control." },
] as const

export type ComponentName = (typeof COMPONENTS)[number]["name"]
export const GROUPS = ["Actions", "Forms", "Display", "Feedback", "Overlays"] as const

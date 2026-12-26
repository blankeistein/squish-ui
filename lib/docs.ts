import { COMPONENTS, type ComponentName } from "./components"

export type Example = {
  file: string
  title: string
  text?: string
  /** Needs a screen of its own, so it is shown in a frame. */
  full?: boolean
}
export type Prop = {
  /** The part it belongs to, such as `SliderThumb`. */
  on: string
  name: string
  type: string
  initial?: string
  text: string
}
export type Doc = {
  /** What it is for and how it behaves, in one or two sentences. */
  text: string
  /** Page on base-ui.com with the props we pass through. */
  base?: string
  /** The package that does the work, when that is not Base UI. */
  uses?: { name: string; href: string }
  /** Something to do once per app, before the component works. */
  setup?: { text: string; code: string }
  /** The first one is the preview at the top of the page. */
  examples: Example[]
  props?: Prop[]
  notes?: string[]
}

const variant = (on: string, type: string, initial: string, text: string): Prop => ({
  on,
  name: "variant",
  type,
  initial,
  text,
})
const size = (on: string, type: string, initial = '"default"'): Prop => ({
  on,
  name: "size",
  type,
  initial,
  text: "How big it is.",
})

export const DOCS: Record<ComponentName, Doc> = {
  accordion: {
    text: "Press a title and the whole card drops, then stays half pushed in while it is open. Good for questions and settings people look up one at a time.",
    base: "accordion",
    examples: [
      { file: "accordion-demo", title: "Preview" },
      { file: "accordion-multiple", title: "Several open at once", text: "Add multiple to keep earlier items open. An item can also be disabled." },
    ],
    props: [
      { on: "Accordion", name: "multiple", type: "boolean", initial: "false", text: "Lets more than one item stay open." },
      { on: "Accordion", name: "defaultValue", type: "string[]", initial: "[]", text: "The items that start open." },
    ],
  },
  alert: {
    text: "A message that stays on the page until its cause is gone. It is flat, because you read it rather than press it.",
    examples: [
      { file: "alert-demo", title: "Preview" },
      { file: "alert-variants", title: "Status", text: "Put an icon first and it turns into a chip in the colour of the status." },
      { file: "alert-action", title: "With an action", text: "AlertAction sits on the right, or below the text on a phone." },
    ],
    props: [variant("Alert", '"default" | "success" | "warning" | "destructive"', '"default"', "The colour of the border and icon chip.")],
    notes: ["For a message that should disappear by itself, use Toast."],
  },
  "alert-dialog": {
    text: "Asks a question that needs an answer before anything else. A click outside does not close it, unlike Dialog.",
    base: "alert-dialog",
    examples: [
      { file: "alert-dialog-demo", title: "Preview" },
      { file: "alert-dialog-small", title: "Small, with an icon", text: "The small size centres its text and stacks the buttons." },
    ],
    props: [
      { on: "AlertDialogContent", name: "size", type: '"default" | "sm"', initial: '"default"', text: "How wide it is, and how its buttons are laid out." },
      variant("AlertDialogAction", "Button variants", '"default"', "Use destructive when the action cannot be undone."),
    ],
    notes: ["AlertDialogAction closes the dialog after your onClick. To keep it open while you wait for something, use a Button and control open yourself."],
  },
  "aspect-ratio": {
    text: "A box that keeps its shape at any width. An image, video or iframe inside fills it, so the page does not jump while it loads.",
    examples: [
      { file: "aspect-ratio-demo", title: "Preview" },
      { file: "aspect-ratio-shapes", title: "Shapes" },
    ],
    props: [
      { on: "AspectRatio", name: "ratio", type: "number", text: "The width divided by the height, such as 16 / 9." },
    ],
  },
  attachment: {
    text: "A file that someone sends or receives. It shows the upload and what went wrong. Add AttachmentTrigger and the whole card becomes a key.",
    examples: [
      { file: "attachment-demo", title: "Preview", text: "Put a Progress in the content to show an upload." },
      { file: "attachment-group", title: "Photos in a row", text: "Press a card to open it. The row scrolls sideways when it does not fit." },
      { file: "attachment-sizes", title: "Sizes, and an empty one" },
    ],
    props: [
      { on: "Attachment", name: "state", type: '"idle" | "uploading" | "processing" | "error" | "done"', initial: '"done"', text: "Idle gets a dashed border, error turns red, and a picture fades while it uploads." },
      size("Attachment", '"default" | "sm" | "xs"', '"default"'),
      { on: "Attachment", name: "orientation", type: '"horizontal" | "vertical"', initial: '"horizontal"', text: "Vertical puts the picture on top." },
      variant("AttachmentMedia", '"icon" | "image"', '"icon"', "What is inside. An image fills the square."),
      { on: "AttachmentTrigger", name: "render", type: "ReactElement", text: "Pass a link to open or download the file." },
    ],
    notes: ["AttachmentTrigger and AttachmentAction have no text of their own, so give both an aria-label with the name of the file."],
  },
  "audio-player": {
    text: "For lessons, podcasts and music. Drag the track to jump, change the speed, or let it repeat. When one starts, any other one stops.",
    examples: [
      { file: "audio-player-demo", title: "Preview" },
      { file: "audio-player-small", title: "Small", text: "One row, for a list or a question in a lesson." },
    ],
    props: [
      { on: "AudioPlayer", name: "src", type: "string", text: "The address of the sound. Everything else an audio element knows works too, such as onEnded." },
      { on: "AudioPlayer", name: "title", type: "ReactNode", text: "What is playing." },
      { on: "AudioPlayer", name: "description", type: "ReactNode", text: "A line below the title, such as who made it." },
      { on: "AudioPlayer", name: "cover", type: "string | ReactNode", text: "The address of a picture, or something of your own. Without it there is a note." },
      { on: "AudioPlayer", name: "size", type: '"default" | "sm"', initial: '"default"', text: "A card, or one row." },
      { on: "AudioPlayer", name: "speeds", type: "number[]", initial: "[1, 1.25, 1.5, 2]", text: "What the speed key goes through." },
      { on: "AudioPlayer", name: "skip", type: "number", initial: "10", text: "How many seconds the two keys next to play jump." },
      { on: "AudioPlayer", name: "labels", type: "object", text: "The words screen readers say, for another language." },
    ],
  },
  avatar: {
    text: "Shows initials until the picture loads, and keeps showing them if it never does.",
    base: "avatar",
    examples: [
      { file: "avatar-demo", title: "Preview" },
      { file: "avatar-sizes", title: "Sizes" },
      { file: "avatar-status", title: "Status", text: "AvatarBadge is a dot, or a small icon. Say the status in the alt text too." },
    ],
    props: [size("Avatar", '"default" | "sm" | "lg"')],
    notes: ["Avatars in a group and status dots have a ring in the page colour. On a card, add *:ring-card to AvatarGroup or ring-card to AvatarBadge."],
  },
  badge: {
    text: "Flat on purpose. Only things you can press have an edge, so a badge never looks like a button.",
    examples: [
      { file: "badge-demo", title: "Preview" },
      { file: "badge-icon", title: "With an icon" },
      { file: "badge-link", title: "As a link", text: "Use render to change the element." },
    ],
    props: [
      variant("Badge", '"default" | "pop" | "secondary" | "success" | "warning" | "destructive" | "outline" | "ghost" | "link"', '"default"', "The colour."),
      { on: "Badge", name: "render", type: "ReactElement", text: "Renders this element instead of a span." },
    ],
  },
  breadcrumb: {
    text: "Shows where a page sits, with a link to every step above it. The links are flat, so they stay quieter than the buttons on the page.",
    examples: [
      { file: "breadcrumb-demo", title: "Preview" },
      { file: "breadcrumb-menu", title: "Long paths", text: "Put the middle steps in a Dropdown Menu." },
      { file: "breadcrumb-separator", title: "Another separator" },
    ],
    props: [
      { on: "BreadcrumbLink", name: "render", type: "ReactElement", text: "Uses the link of your router, such as <Link href=\"/shop\" /> from Next.js." },
      { on: "BreadcrumbSeparator", name: "children", type: "ReactNode", initial: "a chevron", text: "What to show between two steps." },
    ],
  },
  bubble: {
    text: "The words of a chat. One corner is sharper, on the side of whoever is talking. It is flat, because you read it, until you make it a button.",
    examples: [
      { file: "bubble-demo", title: "Preview" },
      { file: "bubble-variants", title: "Colours" },
      { file: "bubble-replies", title: "Quick replies", text: "Render a button to let people answer with one press." },
    ],
    props: [
      variant("Bubble", '"default" | "tinted" | "secondary" | "muted" | "outline" | "ghost" | "destructive"', '"default"', "The colour. Ghost has no bubble at all, for long answers."),
      { on: "Bubble", name: "align", type: '"start" | "end"', initial: '"start"', text: "The side it is on. Inside a Message you set it on the Message instead." },
      { on: "BubbleContent", name: "render", type: "ReactElement", text: "Pass a button or a link to turn it into a key." },
      { on: "BubbleReactions", name: "side", type: '"top" | "bottom"', initial: '"bottom"', text: "Which edge it sits on." },
      { on: "BubbleReactions", name: "align", type: '"start" | "end"', initial: '"end"', text: "Which corner it sits near." },
    ],
    notes: ["The default is a soft version of your theme colour with dark text, so long messages stay easy to read."],
  },
  button: {
    text: "Drops by its full depth, flattens slightly, then springs back. It has the same variants and sizes as the shadcn/ui button, plus pop.",
    base: "button",
    examples: [
      { file: "button-demo", title: "Preview" },
      { file: "button-variants", title: "Variants", text: "Pop is the contrasting second colour of your theme." },
      { file: "button-sizes", title: "Sizes" },
      { file: "button-icon", title: "Icons", text: "A button with only an icon needs an aria-label." },
      { file: "button-loading", title: "Loading", text: "Disable it and show a Spinner while you wait." },
      { file: "button-link", title: "Link", text: "Give a link the look of a button with buttonVariants." },
    ],
    props: [
      variant("Button", '"default" | "pop" | "secondary" | "outline" | "destructive" | "ghost" | "link"', '"default"', "The look. Ghost and link are flat."),
      size("Button", '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"'),
    ],
  },
  "button-group": {
    text: "Keys that belong together, joined in one row. Each one still drops by itself. To choose between options, use Toggle Group.",
    examples: [
      { file: "button-group-demo", title: "Preview" },
      { file: "button-group-split", title: "Split button", text: "One main action, with the others in a menu." },
      { file: "button-group-nested", title: "Groups in a group", text: "Put groups inside a group to set them apart." },
      { file: "button-group-input", title: "With an input" },
      { file: "button-group-vertical", title: "Vertical" },
    ],
    props: [
      { on: "ButtonGroup", name: "orientation", type: '"horizontal" | "vertical"', initial: '"horizontal"', text: "Which way the keys line up." },
      { on: "ButtonGroup", name: "aria-label", type: "string", text: "Says what the buttons have in common." },
    ],
  },
  calendar: {
    text: "A month where every day is a key. Choose one day, a few, or a stretch from one day to another. To open one from a form field, use Date Picker.",
    examples: [
      { file: "calendar-demo", title: "Preview" },
      { file: "calendar-range", title: "From one day to another" },
      { file: "calendar-dropdown", title: "Birthday", text: "Lets people jump to a year straight away." },
      { file: "calendar-disabled", title: "Days you cannot pick" },
    ],
    props: [
      { on: "Calendar", name: "mode", type: '"single" | "multiple" | "range"', text: "What people can choose. Without it the calendar only shows the days." },
      { on: "Calendar", name: "captionLayout", type: '"label" | "dropdown" | "dropdown-months" | "dropdown-years"', initial: '"label"', text: "Turns the month and year into menus. Set startMonth and endMonth with it." },
      { on: "Calendar", name: "disabled", type: "Matcher | Matcher[]", text: "Days nobody can choose, as dates, ranges or weekdays." },
      { on: "Calendar", name: "numberOfMonths", type: "number", initial: "1", text: "Shows more months side by side." },
      { on: "Calendar", name: "fixedWeeks", type: "boolean", initial: "true", text: "Always shows six weeks, so the height does not jump." },
      { on: "Calendar", name: "locale", type: "Locale", initial: "en-US", text: "Language and first day of the week. Import one from react-day-picker/locale." },
    ],
    notes: ["The dates are handled by React DayPicker, which installs along with it. Its other props work here too."],
  },
  card: {
    text: "A raised surface with the same solid edge as a button. It holds still, since it is not a control.",
    examples: [
      { file: "card-demo", title: "Preview" },
      { file: "card-plain", title: "Only a header" },
    ],
  },
  carousel: {
    text: "Cards in a row that you swipe, drag or step through with the keys below. They always stop neatly on a card.",
    examples: [
      { file: "carousel-demo", title: "Preview" },
      { file: "carousel-sizes", title: "Several at once", text: "Give each CarouselItem a basis. With slidesToScroll set to auto, one press moves a whole screen." },
      { file: "carousel-vertical", title: "Up and down", text: "CarouselContent needs a height." },
    ],
    props: [
      { on: "Carousel", name: "orientation", type: '"horizontal" | "vertical"', initial: '"horizontal"', text: "The direction of the slides." },
      { on: "Carousel", name: "opts", type: "EmblaOptionsType", text: "Options for Embla, which does the moving, such as loop: true or align: \"start\"." },
      { on: "Carousel", name: "plugins", type: "EmblaPluginType[]", text: "Embla plugins, such as autoplay." },
      { on: "Carousel", name: "setApi", type: "(api) => void", text: "Gives you the Embla API, to move it from outside." },
      { on: "CarouselDots", name: "label", type: "(slide: number) => string", text: "What a screen reader says for each dot. Use it to translate." },
    ],
    notes: [
      "Give the carousel an aria-label that says what is in it.",
      "People often miss what is on later slides, so put the most important one first.",
    ],
  },
  chart: {
    text: "Charts made with Recharts, in the colours of your theme. Point at a bar or line, or use the arrow keys, to see its numbers.",
    examples: [
      { file: "chart-demo", title: "Preview" },
      { file: "chart-line", title: "Lines", text: "For something that changes over time. Add a legend as soon as there are two." },
      { file: "chart-stacked", title: "Stacked bars", text: "For parts of a total, compared between a few things." },
      { file: "chart-donut", title: "Donut", text: "For the parts of one whole. Keep it to five at most." },
      { file: "chart-area", title: "Area" },
    ],
    props: [
      { on: "ChartContainer", name: "config", type: "ChartConfig", text: "The label and colour of every series. A colour becomes var(--color-<key>) inside the chart." },
      { on: "ChartTooltipContent", name: "indicator", type: '"dot" | "line" | "dashed"', initial: '"dot"', text: "The mark in front of each name." },
      { on: "ChartTooltipContent", name: "hideLabel", type: "boolean", initial: "false", text: "Leaves out the title." },
      { on: "ChartTooltipContent", name: "nameKey", type: "string", text: "The field that holds the name of a row. You need it for a donut. ChartLegendContent has it too." },
      { on: "ChartTooltipContent", name: "formatter", type: "(value, name, item) => ReactNode", text: "Draws a row yourself, for example with a unit." },
    ],
    notes: [
      "--chart-1 to --chart-5 come from your seed colour. The theme generator picks them so that neighbours stay easy to tell apart, also for colour blind people. Use them in that order.",
      "To give a text in the chart another colour, use a class such as fill-white! on it.",
      "Some of these colours are light. Show the numbers as well, with labels, an axis or a table.",
    ],
  },
  checkbox: {
    text: "A small key that stays pushed in when ticked.",
    base: "checkbox",
    examples: [
      { file: "checkbox-demo", title: "Preview" },
      { file: "checkbox-description", title: "With a description", text: "Use Field to line up longer text." },
      { file: "checkbox-states", title: "States", text: "Mixed is for a group that is only partly selected." },
    ],
    props: [
      { on: "Checkbox", name: "checked", type: "boolean", text: "Controls it from outside. Use defaultChecked to only set the start." },
      { on: "Checkbox", name: "onCheckedChange", type: "(checked: boolean) => void", text: "Runs when it changes." },
      { on: "Checkbox", name: "indeterminate", type: "boolean", initial: "false", text: "Shows the mixed state." },
    ],
  },
  "code-block": {
    text: "Shows code, output or an error. The colours come from your theme, so they change along with it.",
    examples: [
      { file: "code-block-demo", title: "Preview" },
      { file: "code-block-lines", title: "Changed lines" },
      { file: "code-block-more", title: "Show more" },
      { file: "code-block-error", title: "Errors and small output", text: "Plain text needs no highlighter. With wrap, long lines continue on the next one." },
      { file: "code-block-server", title: "On the server", text: "In a server component, use highlightCode. The browser then downloads no highlighter. Without a header, the copy button sits in the corner." },
    ],
    props: [
      variant("CodeBlock", '"default" | "destructive"', '"default"', "Use destructive for errors."),
      size("CodeBlock", '"default" | "sm"', '"default"'),
      { on: "CodeBlockContent", name: "lineNumbers", type: "boolean", initial: "false", text: "Numbers the lines. The numbers are not copied along." },
      { on: "CodeBlockContent", name: "startLine", type: "number", initial: "1", text: "The number of the first line." },
      { on: "CodeBlockContent", name: "wrap", type: "boolean", initial: "false", text: "Continues long lines on the next line, so nobody has to scroll sideways." },
      variant("CodeBlockLine", '"default" | "highlighted" | "added" | "removed"', '"default"', "The colour behind the line."),
      { on: "CodeBlockCopyButton", name: "value", type: "string", text: "The text to copy." },
    ],
    notes: [
      "useHighlightedCode(code, language) colours code in the browser, also while an assistant is still writing it. Until the language has loaded, the code is plain.",
      "The list of languages is in highlighter.tsx. Add the ones you need.",
      'With cacheComponents in Next.js, put "use cache" at the top of the component that calls highlightCode.',
      "To change a colour, set a variable such as --syntax-token-string on the CodeBlock.",
    ],
  },
  collapsible: {
    text: "A key that folds one part of the page open and shut. The key stays pushed in while it is open. For a list of questions, use Accordion.",
    base: "collapsible",
    examples: [
      { file: "collapsible-demo", title: "Preview" },
      { file: "collapsible-form", title: "More options in a form" },
    ],
    props: [
      { on: "Collapsible", name: "defaultOpen", type: "boolean", initial: "false", text: "Starts open." },
      { on: "Collapsible", name: "open", type: "boolean", text: "Controls it yourself, together with onOpenChange." },
      { on: "CollapsibleContent", name: "keepMounted", type: "boolean", initial: "false", text: "Keeps the content in the page while it is closed, so a form does not lose what was typed." },
    ],
  },
  "color-picker": {
    text: "Drag through the colours, type a hex code or press a ready-made one. It opens next to the key on a computer, and as a bottom sheet on a phone.",
    examples: [
      { file: "color-picker-demo", title: "Preview" },
      { file: "color-picker-presets", title: "Your own colours", text: "Pass the ready-made colours yourself. A label is what a screen reader says." },
      { file: "color-picker-swatch", title: "Only the colour", text: "A small key in the colour itself, for a toolbar or next to something else." },
      { file: "color-picker-panel", title: "Always open", text: "ColorPickerPanel is the picker without a button around it." },
    ],
    props: [
      { on: "ColorPicker", name: "value", type: "string", text: "Such as #ffb01f. Use defaultValue to let it keep track by itself." },
      { on: "ColorPicker", name: "onValueChange", type: "(value: string) => void", text: "Called with each new colour as #rrggbb, also while dragging." },
      { on: "ColorPicker", name: "presets", type: "(string | { value, label })[]", initial: "six colours", text: "Ready-made colours. Pass an empty array for none." },
      { on: "ColorPicker", name: "variant", type: '"field" | "swatch"', initial: '"field"', text: "A wide field, or a square key that needs an aria-label." },
      { on: "ColorPicker", name: "placeholder", type: "string", initial: '"Pick a colour"', text: "Shown until there is a colour." },
      { on: "ColorPicker", name: "title", type: "string", text: "The heading of the sheet. Uses the placeholder if you leave it out." },
      { on: "ColorPicker", name: "doneLabel", type: "string", initial: '"Done"', text: "The button that closes the sheet." },
      { on: "ColorPicker", name: "labels", type: "object", text: "What a screen reader calls the parts, to translate them: saturation, brightness, hue, hex, presets and eyedropper." },
      { on: "ColorPicker", name: "name", type: "string", text: "Sends the colour along with a form." },
    ],
    notes: [
      "A button to pick a colour from the screen appears in browsers that can do that, such as Chrome and Edge on a computer.",
      "In the big square, the arrow keys go in all four directions. Hold Shift to go faster.",
    ],
  },
  combobox: {
    text: "A list you can search by typing. Use it instead of Select when there are more options than fit on the screen.",
    base: "combobox",
    examples: [
      { file: "combobox-demo", title: "Preview" },
      { file: "combobox-multiple", title: "Several choices", text: "Each choice becomes a chip. Backspace removes the last one." },
      { file: "combobox-button", title: "Search inside the list", text: "Render the trigger as a Button and move the input into the content. It then looks like a Select." },
      { file: "combobox-groups", title: "Groups, with a clear button" },
      { file: "combobox-states", title: "Invalid and disabled" },
    ],
    props: [
      { on: "Combobox", name: "items", type: "string[] | { value, label }[] | { items }[]", text: "What to search through. Give groups an items list of their own." },
      { on: "Combobox", name: "multiple", type: "boolean", initial: "false", text: "Lets people choose several. Use it with ComboboxChips." },
      { on: "Combobox", name: "autoHighlight", type: "boolean", initial: "false", text: "Highlights the first match while typing, so Enter picks it." },
      { on: "ComboboxInput", name: "showTrigger", type: "boolean", initial: "true", text: "Shows the arrow that opens the list." },
      { on: "ComboboxInput", name: "showClear", type: "boolean", initial: "false", text: "Shows a cross once something is chosen." },
      { on: "ComboboxChip", name: "showRemove", type: "boolean", initial: "true", text: "Shows a cross on the chip." },
    ],
    notes: ["ComboboxLabel has to sit inside a ComboboxGroup."],
  },
  command: {
    text: "A search box with a list of things to do. Put it in a dialog and open it with a shortcut, and people can get anywhere without the mouse.",
    examples: [
      { file: "command-demo", title: "Preview" },
      { file: "command-dialog", title: "In a dialog", text: "Press the button, or Ctrl K. On a Mac that is ⌘ K." },
      { file: "command-checked", title: "Marking a choice" },
    ],
    props: [
      { on: "Command", name: "label", type: "string", text: "Names the search box for screen readers." },
      { on: "CommandDialog", name: "title", type: "string", initial: '"Command menu"', text: "Names the dialog for screen readers." },
      { on: "CommandItem", name: "onSelect", type: "(value: string) => void", text: "Runs on a click or Enter." },
      { on: "CommandItem", name: "keywords", type: "string[]", text: "Other words that should find it too." },
      { on: "CommandItem", name: "data-checked", type: "boolean", text: "Marks the current choice." },
    ],
    notes: ["The searching is done by cmdk, which installs along with it. To pick a value in a form, use Combobox."],
  },
  confetti: {
    text: "Call confetti() when something good happens. It is thrown from the element you pass, in the colours of your theme, and never gets in the way of a press.",
    examples: [
      { file: "confetti-demo", title: "Preview" },
      { file: "confetti-point", title: "More, from anywhere", text: "Without an element it comes from the middle of the screen. You can also pass a point." },
    ],
    props: [
      { on: "confetti", name: "from", type: "Element | { x, y }", text: "Where it comes from, on the screen." },
      { on: "confetti", name: "count", type: "number", initial: "80", text: "How many pieces. It goes in the second argument, as { count }." },
    ],
    notes: ["On a device that is set to less motion, or that saves its battery, the confetti fades in and out instead of flying. Screen readers do not notice it, so also say the good news in words."],
  },
  "context-menu": {
    text: "Actions for one thing, right where you click it. Opens with a right-click, or by pressing and holding on a phone.",
    base: "context-menu",
    examples: [
      { file: "context-menu-demo", title: "Preview" },
      { file: "context-menu-options", title: "Options and submenus", text: "It has the same parts as Dropdown Menu." },
    ],
    props: [
      variant("ContextMenuItem", '"default" | "destructive"', '"default"', "Red, for actions that remove something."),
      { on: "ContextMenuItem", name: "inset", type: "boolean", initial: "false", text: "Lines up with items that have an icon." },
    ],
    notes: ["Many people never right-click, so offer the same actions somewhere they can see them too."],
  },
  "data-table": {
    text: "A Table that does the work: click a header to sort, search in every column, tick rows, hide columns and turn pages.",
    uses: { name: "TanStack Table", href: "https://tanstack.com/table/latest/docs/overview" },
    examples: [
      { file: "data-table-demo", title: "Preview" },
      { file: "data-table-simple", title: "The smallest one", text: "Only data and columns. Every header sorts by itself." },
      { file: "data-table-filter", title: "Filter by status", text: "Set the filter of one column from any control. Use empty to show what to do when nothing is left." },
      { file: "data-table-actions", title: "Actions", text: "A menu on each row, and one key for all rows you ticked." },
    ],
    props: [
      { on: "useDataTable", name: "data, columns", type: "TData[], ColumnDef[]", text: "Your rows, and what to show of them. Keep both the same between renders, or it does its work again each time." },
      { on: "useDataTable", name: "pageSize", type: "number", initial: "10", text: "How many rows on a page. Pass data.length to show them all." },
      { on: "useDataTable", name: "getRowId", type: "(row) => string", text: "Keeps the right rows ticked when the data changes." },
      { on: "Column", name: "meta.align", type: '"start" | "center" | "end"', initial: '"start"', text: "Use end for numbers. Their digits then line up." },
      { on: "Column", name: "meta.label", type: "string", text: "The name in the columns menu, when the header is not plain text." },
      { on: "Column", name: "enableSorting, enableHiding", type: "boolean", initial: "true", text: "Set to false to turn it off for one column." },
      { on: "DataTable", name: "empty", type: "ReactNode", initial: '"Nothing found."', text: "What to show when there are no rows." },
      { on: "DataTablePagination", name: "labels", type: "{ rows, selected, previous, next }", text: "The words, for other languages." },
    ],
    notes: ["When your server does the sorting and the pages, set manualSorting, manualPagination and rowCount, and pass state with its on…Change handlers."],
  },
  "date-picker": {
    text: "A field that opens a calendar. On a computer it opens next to the field, and on a phone it slides up as a bottom sheet with bigger days.",
    examples: [
      { file: "date-picker-demo", title: "Preview" },
      { file: "date-picker-range", title: "From one day to another", text: "The first press starts the stay and the second one ends it." },
      { file: "date-picker-birthday", title: "Birthday", text: "Lets people jump to a year straight away." },
      { file: "date-picker-disabled", title: "Days you cannot pick" },
      { file: "date-picker-locale", title: "Another language", text: "The locale changes the date, the calendar and the first day of the week." },
    ],
    props: [
      { on: "DatePicker", name: "mode", type: '"single" | "range"', initial: '"single"', text: "One day, or everything from one day to another." },
      { on: "DatePicker", name: "value", type: "Date | DateRange", text: "What is chosen. Use defaultValue to let it keep track by itself." },
      { on: "DatePicker", name: "onValueChange", type: "(value) => void", text: "Runs on every choice." },
      { on: "DatePicker", name: "placeholder", type: "string", initial: '"Pick a day"', text: "Shown until there is a date." },
      { on: "DatePicker", name: "title", type: "string", text: "The heading of the sheet. Uses the placeholder if you leave it out." },
      { on: "DatePicker", name: "doneLabel", type: "string", initial: '"Done"', text: "The button that closes the sheet." },
      { on: "DatePicker", name: "locale", type: "Locale", initial: "en-US", text: "Import one from react-day-picker/locale." },
      { on: "DatePicker", name: "name", type: "string", text: "Sends the date along with a form, such as 2027-06-12. A range sends two." },
      { on: "DatePicker", name: "calendarProps", type: "object", text: "Anything else for the Calendar inside, such as disabled or captionLayout." },
    ],
    notes: ["On a computer it closes once you have chosen. On a phone it waits for Done, or a swipe down, so you can see what you picked."],
  },
  dialog: {
    text: "Bounces in over the page and leaves quickly. Escape or a click outside closes it.",
    base: "dialog",
    examples: [
      { file: "dialog-demo", title: "Preview" },
      { file: "dialog-close", title: "Close button in the footer", text: "Hide the cross and show a full button instead." },
    ],
    props: [
      { on: "DialogContent", name: "showCloseButton", type: "boolean", initial: "true", text: "Shows the cross in the corner." },
      { on: "DialogFooter", name: "showCloseButton", type: "boolean", initial: "false", text: "Adds a Close button after its children." },
    ],
    notes: ["When people must choose before they go on, use Alert Dialog."],
  },
  direction: {
    text: "For languages you read from right to left, such as Arabic and Hebrew. The components turn around: icons swap sides, sliders fill from the right and arrow keys follow.",
    setup: {
      text: "Set dir on the html element for the layout, and wrap your app in DirectionProvider for the keyboard and the menus. You need both.",
      code: `import { DirectionProvider } from "@/components/ui/direction"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <DirectionProvider direction="rtl">{children}</DirectionProvider>
      </body>
    </html>
  )
}`,
    },
    examples: [
      { file: "direction-demo", title: "Preview" },
      { file: "direction-hook", title: "Reading the direction", text: "useDirection tells your own components which way to go. Without a provider it is left to right." },
    ],
    props: [
      { on: "DirectionProvider", name: "direction", type: '"ltr" | "rtl"', initial: '"ltr"', text: "The reading direction of everything inside." },
    ],
    notes: [
      "In your own classes, write ms-4 instead of ml-4 and text-start instead of text-left. They follow the direction by themselves.",
      "Turn arrows around with rtl:rotate-180. Leave icons without a direction, such as a tick, as they are.",
      "Side names stay literal: a Sheet or Sidebar with side left is always on the left. Choose the other side for right to left.",
    ],
  },
  drawer: {
    text: "A card you can swipe away with your thumb, made for phones. On a computer you can drag it with the mouse. Without the swiping, use Sheet.",
    base: "drawer",
    examples: [
      { file: "drawer-demo", title: "Preview" },
      { file: "drawer-snap", title: "Halfway stops", text: "With snap points it opens partway, and you drag it up for more." },
      { file: "drawer-sides", title: "Directions" },
      { file: "drawer-nested", title: "On top of each other" },
    ],
    props: [
      { on: "Drawer", name: "swipeDirection", type: '"up" | "right" | "down" | "left"', initial: '"down"', text: "Which way you swipe it off the screen. It also comes in from there." },
      { on: "Drawer", name: "snapPoints", type: "(number | string)[]", text: "Heights it can stop at, from low to high. Use 0 to 1 for a part of the screen, or a string such as \"22rem\". Only for down." },
      { on: "DrawerContent", name: "showSwipeHandle", type: "boolean", initial: "true", text: "Shows the bar that tells people they can drag." },
    ],
    notes: ["Not everyone can swipe, so put a DrawerClose button inside when there is more to do than read."],
  },
  "dropdown-menu": {
    text: "Actions, checkboxes, single choices and submenus. Its button stays pushed in while the menu is open.",
    base: "menu",
    examples: [
      { file: "dropdown-menu-demo", title: "Preview" },
      { file: "dropdown-menu-options", title: "Options", text: "Checkbox and radio items keep the menu open, so people can change several things." },
      { file: "dropdown-menu-submenu", title: "Submenu" },
    ],
    props: [
      { on: "DropdownMenuContent", name: "side", type: '"top" | "right" | "bottom" | "left"', initial: '"bottom"', text: "Where it opens. It flips when there is no room." },
      { on: "DropdownMenuContent", name: "align", type: '"start" | "center" | "end"', initial: '"start"', text: "Which edge of the button it lines up with." },
      variant("DropdownMenuItem", '"default" | "destructive"', '"default"', "Red, for actions that remove something."),
      { on: "DropdownMenuItem", name: "inset", type: "boolean", initial: "false", text: "Lines up with items that have an icon." },
    ],
    notes: ["DropdownMenuLabel has to sit inside a DropdownMenuGroup or DropdownMenuRadioGroup."],
  },
  empty: {
    text: "Fills the space where content will be. Say what goes here, and offer the first step.",
    examples: [
      { file: "empty-demo", title: "Preview" },
      { file: "empty-search", title: "No results", text: "Leave out the border inside a page that already has one." },
    ],
    props: [variant("EmptyMedia", '"default" | "icon"', '"default"', "Icon puts it on a coloured tile.")],
  },
  field: {
    text: "Holds a label, a control, and the help or error that goes with it. It works with every form control in the library.",
    examples: [
      { file: "field-demo", title: "Preview" },
      { file: "field-error", title: "Error", text: "Set data-invalid on the field and aria-invalid on the control." },
      { file: "field-horizontal", title: "Label beside the control" },
      { file: "field-set", title: "Group of fields", text: "FieldSet and FieldLegend name a group for screen readers too." },
      { file: "field-choice-card", title: "Choice card", text: "Wrap a whole Field in FieldLabel and all of it can be pressed." },
    ],
    props: [
      { on: "Field", name: "orientation", type: '"vertical" | "horizontal" | "responsive"', initial: '"vertical"', text: "Responsive goes side by side once its FieldGroup is wide enough." },
      { on: "Field", name: "data-invalid", type: "boolean", text: "Turns the label red." },
      variant("FieldLegend", '"legend" | "label"', '"legend"', "Label makes it as small as a field label."),
      { on: "FieldError", name: "errors", type: "{ message?: string }[]", text: "Messages from a form library. Repeats are shown once." },
    ],
    notes: ["Connect the parts yourself: htmlFor on the label, id on the control, and aria-describedby for help and errors."],
  },
  "file-upload": {
    text: "Press it to pick files, or drop them on it. It checks the type and size, then hands you the files. The upload itself is up to you, and each file shows how far along it is.",
    examples: [
      { file: "file-upload-demo", title: "Preview", text: "Files over 5 MB are turned down. Nothing leaves your browser here, the upload is only played." },
      { file: "file-upload-photo", title: "One photo", text: "Without multiple, a new file replaces the one before it." },
    ],
    props: [
      { on: "FileUpload", name: "onFiles", type: "(files: File[]) => void", text: "Gets the files that fit." },
      { on: "FileUpload", name: "onReject", type: "(rejected: RejectedFile[]) => void", text: 'Gets the others, each with a reason: "type", "size" or "count".' },
      { on: "FileUpload", name: "accept", type: "string", text: "What fits, such as image/*,.pdf. Dropped files are checked too." },
      { on: "FileUpload", name: "maxSize", type: "number", text: "The largest file that fits, in bytes." },
      { on: "FileUpload", name: "multiple", type: "boolean", initial: "false", text: "Takes more than one file at a time." },
      { on: "FileUploadItem", name: "file", type: "File", text: "Shows its name and size, and a preview when it is a picture." },
      { on: "FileUploadItem", name: "progress", type: "number", text: "From 0 to 100. Leave it out before and after the upload." },
      { on: "FileUploadItem", name: "error", type: "ReactNode", text: "What went wrong. It turns the file red." },
      { on: "FileUploadItem", name: "onRemove", type: "() => void", text: "Adds a cross to remove the file." },
    ],
    notes: ["People can change what a browser sends, so check the type and size on your server as well."],
  },
  "hover-card": {
    text: "Shows a bit of what is behind a link, so people can decide whether to follow it. Opens when the mouse rests on the link.",
    base: "preview-card",
    examples: [
      { file: "hover-card-demo", title: "Preview" },
      { file: "hover-card-link", title: "With a picture" },
    ],
    props: [
      { on: "HoverCardTrigger", name: "delay", type: "number", initial: "400", text: "How long the mouse has to rest on it, in milliseconds." },
      { on: "HoverCardTrigger", name: "closeDelay", type: "number", initial: "300", text: "How long it stays after the mouse has left." },
      { on: "HoverCardContent", name: "side", type: '"top" | "right" | "bottom" | "left"', initial: '"bottom"', text: "Where it opens. It flips when there is no room." },
      { on: "HoverCardContent", name: "align", type: '"start" | "center" | "end"', initial: '"center"', text: "Which edge of the link it lines up with." },
    ],
    notes: ["It does not open on a phone, where a tap follows the link. Only show what is on the linked page too. For anything else, use Popover."],
  },
  input: {
    text: "Sunk into the page instead of raised above it, so nobody mistakes it for a button.",
    base: "input",
    examples: [
      { file: "input-demo", title: "Preview" },
      { file: "input-field", title: "With a label and help" },
      { file: "input-states", title: "States", text: "Invalid, disabled, and a file picker." },
    ],
  },
  "input-group": {
    text: "One sunken field around an input and whatever belongs to it, such as an icon, a unit or a button. Clicking an icon or text puts the cursor in the input.",
    base: "input",
    examples: [
      { file: "input-group-demo", title: "Preview" },
      { file: "input-group-text", title: "Text" },
      { file: "input-group-button", title: "Buttons" },
      { file: "input-group-textarea", title: "Textarea", text: "Use a block align to put a row above or below." },
      { file: "input-group-states", title: "Invalid and disabled" },
    ],
    props: [
      { on: "InputGroupAddon", name: "align", type: '"inline-start" | "inline-end" | "block-start" | "block-end"', initial: '"inline-start"', text: "Which side of the input it sits on." },
      { on: "InputGroupButton", name: "size", type: '"xs" | "sm" | "icon-xs" | "icon-sm"', initial: '"sm"', text: "How big it is." },
      { on: "InputGroupButton", name: "variant", type: "Button variants", initial: '"ghost"', text: "The same looks as Button." },
    ],
    notes: ["Use InputGroupInput and InputGroupTextarea inside it. A plain Input would bring its own frame."],
  },
  "input-otp": {
    text: "One slot per digit, for a code from an email or a PIN. Typing moves on by itself, Backspace goes back, and pasting fills every slot.",
    base: "otp-field",
    examples: [
      { file: "input-otp-demo", title: "Preview" },
      { file: "input-otp-check", title: "Checking the code", text: "Set aria-invalid on the slots when the code is wrong." },
      { file: "input-otp-letters", title: "Letters and digits" },
    ],
    props: [
      { on: "InputOTP", name: "maxLength", type: "number", text: "How many characters the code has. Add one InputOTPSlot for each." },
      { on: "InputOTP", name: "onValueComplete", type: "(value: string) => void", text: "Runs when the last slot is filled." },
      { on: "InputOTP", name: "autoSubmit", type: "boolean", initial: "false", text: "Submits the form when the last slot is filled." },
      { on: "InputOTP", name: "validationType", type: '"numeric" | "alpha" | "alphanumeric" | "none"', initial: '"numeric"', text: "Which characters it accepts." },
      { on: "InputOTP", name: "mask", type: "boolean", initial: "false", text: "Hides what you type, like a password." },
      { on: "InputOTPSlot", name: "index", type: "number", text: "Its place in the row, starting at 0. Screen readers hear it." },
    ],
    notes: ["Unlike shadcn/ui it does not need the input-otp package. Use onValueChange where you would use onChange."],
  },
  item: {
    text: "A row with a picture, a title, a line of text and something to press. Use it for settings, messages, files and search results.",
    examples: [
      { file: "item-demo", title: "Preview" },
      { file: "item-list", title: "A list", text: "Rows without an outline fit inside a Card." },
      { file: "item-sizes", title: "Sizes" },
      { file: "item-footer", title: "With a footer", text: "ItemHeader and ItemFooter take a full row above and below." },
    ],
    props: [
      variant("Item", '"default" | "outline" | "muted"', '"default"', "No surface, a raised one or a flat one."),
      size("Item", '"default" | "sm" | "xs"'),
      { on: "Item", name: "render", type: "ReactElement", text: "Pass a link or a button to make the whole row pressable. A raised row then drops like a key." },
      variant("ItemMedia", '"default" | "icon" | "image"', '"default"', "Puts an icon on a tile, or crops a picture."),
    ],
    notes: [
      "Do not put a button inside a row that is a link itself.",
      "For a label with a control, such as a switch, use Field.",
    ],
  },
  kbd: {
    text: "A tiny keycap that names a keyboard shortcut. On a filled button or in a tooltip it turns into a flat tint, so it does not look like a second button.",
    examples: [
      { file: "kbd-demo", title: "Preview" },
      { file: "kbd-inside", title: "In a button and a tooltip", text: "Point at the second button to see the tooltip." },
    ],
    notes: ["It only shows the shortcut. Listening for the keys is up to your app."],
  },
  label: {
    text: "Names a control. Pressing the label works like pressing the control, which makes small ones easier to hit.",
    examples: [
      { file: "label-demo", title: "Preview" },
      { file: "label-wrap", title: "Around a control", text: "Wrapped like this, you do not need htmlFor and id." },
    ],
  },
  leaderboard: {
    text: "A ranking for games, lessons and teams. When the order changes, the rows glide to their new place.",
    examples: [
      { file: "leaderboard-demo", title: "Preview", text: "Earn some points and climb." },
      { file: "leaderboard-podium", title: "Podium", text: "For the first three. Write them from first to third, which is also how they are read out." },
    ],
    props: [
      { on: "LeaderboardItem", name: "rank", type: "number", text: "The place. The first three get a medal." },
      { on: "LeaderboardItem", name: "you", type: "boolean", initial: "false", text: "Puts an outline around your own row." },
      { on: "LeaderboardItem", name: "change", type: "number", initial: "0", text: "How many places it went up, or down when it is below zero." },
      { on: "LeaderboardPlace", name: "place", type: "1 | 2 | 3", text: "Which stand of the podium." },
    ],
    notes: ["Give each row a key that belongs to the person, not to the place, or the rows cannot glide."],
  },
  "lesson-path": {
    text: "A path of levels that swings from side to side. The current level has a ring that fills up and a bubble that hops, and the ones after it are locked.",
    examples: [
      { file: "lesson-path-demo", title: "Preview", text: "Press the star a few times to finish the level." },
      { file: "lesson-path-chest", title: "Icons, names and a chest", text: "A stop can be anything, such as a Reward Chest." },
    ],
    props: [
      { on: "LessonPathNode", name: "state", type: '"done" | "current" | "locked"', initial: '"locked"', text: "Where you are with this level." },
      { on: "LessonPathNode", name: "label", type: "string", text: "What screen readers call it." },
      { on: "LessonPathNode", name: "stateLabel", type: "string", text: "What screen readers say after the name, for another language." },
      { on: "LessonPathNode", name: "progress", type: "number", initial: "0", text: "How full the ring of the current level is, from 0 to 100." },
      { on: "LessonPathNode", name: "hint", type: "ReactNode", text: "The bubble above the current level, such as Start." },
    ],
    notes: [
      "The key passes everything on, so it can open a Popover, a Sheet or a Dialog. Add disabled if a locked level should do nothing.",
      "The path swings by itself. To place a stop yourself, give the item a class such as [--turn:1]. Below zero is to the left.",
    ],
  },
  marker: {
    text: "Something that happened in a chat but that nobody said: a new day, someone who joined, or a task still going on.",
    examples: [
      { file: "marker-demo", title: "Preview" },
      { file: "marker-link", title: "Buttons and links" },
    ],
    props: [
      variant("Marker", '"default" | "separator" | "border"', '"default"', "A line of text, text between two lines, or text above a line."),
      { on: "Marker", name: "render", type: "ReactElement", text: "Pass a button or a link to make it pressable." },
    ],
    notes: ["Add role=\"status\" when the text changes by itself, so screen readers mention it."],
  },
  menubar: {
    text: "A row of menus, like at the top of a desktop app. Once one is open, move along to open the next.",
    base: "menubar",
    examples: [
      { file: "menubar-demo", title: "Preview" },
      { file: "menubar-options", title: "Options and submenus", text: "It has the same parts as Dropdown Menu." },
    ],
    props: [
      { on: "Menubar", name: "loopFocus", type: "boolean", initial: "true", text: "Goes back to the first name after the last." },
      { on: "Menubar", name: "disabled", type: "boolean", initial: "false", text: "Turns the whole bar off." },
      variant("MenubarItem", '"default" | "destructive"', '"default"', "Red, for actions that remove something."),
    ],
    notes: ["It suits editors and other big tools. For the pages of a website, use Navigation Menu."],
  },
  message: {
    text: "Places a Bubble in a chat, with a face next to it, a name above it and the time or some buttons below.",
    examples: [
      { file: "message-demo", title: "Preview" },
      { file: "message-group", title: "Several in a row", text: "Leave MessageAvatar empty until the last one. Only that one gets the sharp corner." },
      { file: "message-actions", title: "With buttons", text: "The ghost bubble suits long answers, such as those of an assistant." },
    ],
    props: [
      { on: "Message", name: "align", type: '"start" | "end"', initial: '"start"', text: "Use \"end\" for the person who is reading." },
    ],
    notes: ["When the avatar is the only thing that shows who is talking, give it an alt text."],
  },
  "message-scroller": {
    text: "The part of a chat that scrolls. It stays at the newest message, and stops doing so the moment someone scrolls up to read. A button then brings them back.",
    examples: [
      { file: "message-scroller-demo", title: "Preview" },
      { file: "message-scroller-answer", title: "An answer that is being written", text: "The question goes to the top, and the answer grows below it. Set scrollAnchor on the rows that start a new turn." },
      { file: "message-scroller-history", title: "Older messages", text: "Rows you add at the top do not move what someone is reading. Keep the button above MessageScrollerContent, not inside it." },
    ],
    props: [
      { on: "MessageScrollerProvider", name: "autoScroll", type: "boolean", initial: "false", text: "Follows a message while it grows, as long as the reader is at the end." },
      { on: "MessageScrollerProvider", name: "defaultScrollPosition", type: '"start" | "end" | "last-anchor"', initial: '"end"', text: "Where the chat opens." },
      { on: "MessageScrollerProvider", name: "scrollPreviousItemPeek", type: "number", initial: "64", text: "How many pixels of the previous message stay in view above a new turn." },
      { on: "MessageScrollerItem", name: "messageId", type: "string", text: "A fixed name for the row, to keep its place and to jump to it." },
      { on: "MessageScrollerItem", name: "scrollAnchor", type: "boolean", initial: "false", text: "Scrolls this row to the top when it is added." },
      { on: "MessageScrollerButton", name: "direction", type: '"start" | "end"', initial: '"end"', text: "Which end it goes to." },
      variant("MessageScrollerButton", "The same as Button", '"outline"', "The colour of the button."),
      size("MessageScrollerButton", "The same as Button", '"icon-sm"'),
    ],
    notes: [
      "It fills its parent, so the parent needs a height.",
      "Call useMessageScroller() inside the provider to scroll from your own code, with scrollToMessage, scrollToStart and scrollToEnd.",
      "The behaviour comes from @shadcn/react, so the parts match those of shadcn/ui.",
    ],
  },
  "native-select": {
    text: "Looks like Select, but opens the list of the browser. On a phone that is the picker people already know, which is easy to scroll with a thumb.",
    examples: [
      { file: "native-select-demo", title: "Preview" },
      { file: "native-select-groups", title: "Groups" },
      { file: "native-select-states", title: "Small, invalid and disabled" },
    ],
    props: [
      size("NativeSelect", '"default" | "sm"'),
      { on: "NativeSelect", name: "className", type: "string", text: "Goes to the key around it, so w-full makes it wide. All other props go to the <select>." },
    ],
    notes: [
      "Good for long lists, such as countries. For icons or text of your own in the list, use Select.",
      "The key stays down while the list is open in browsers that support :open.",
    ],
  },
  "navigation-menu": {
    text: "The menu at the top of a website. All items share one card, which slides and stretches from one to the next as you move along.",
    base: "navigation-menu",
    examples: [
      { file: "navigation-menu-demo", title: "Preview" },
      { file: "navigation-menu-links", title: "Only links", text: "Give a link navigationMenuTriggerStyle() to make it look like the other items in the bar." },
    ],
    props: [
      { on: "NavigationMenu", name: "align", type: '"start" | "center" | "end"', initial: '"start"', text: "Which edge of the item the card lines up with." },
      { on: "NavigationMenu", name: "delay", type: "number", initial: "50", text: "How long the mouse has to rest on an item, in milliseconds." },
      { on: "NavigationMenuLink", name: "active", type: "boolean", initial: "false", text: "Marks the page people are on." },
      { on: "NavigationMenuLink", name: "render", type: "ReactElement", text: "Use it for the links of your framework, such as render={<Link href=\"/\" />}." },
    ],
    notes: ["For the menu of an app, use Sidebar. It also becomes a drawer on phones."],
  },
  "number-field": {
    text: "For amounts that are easier to press than to type. Hold a key and the number runs. You can type in the middle too, or use the arrow keys.",
    base: "number-field",
    examples: [
      { file: "number-field-demo", title: "Preview", text: "At its lowest and highest number, a key switches itself off." },
      { file: "number-field-format", title: "Money and steps", text: "The format takes the options of Intl.NumberFormat." },
      { file: "number-field-sizes", title: "Sizes and quieter keys" },
    ],
    props: [
      { on: "NumberField", name: "value", type: "number | null", text: "Null while it is empty." },
      { on: "NumberField", name: "onValueChange", type: "(value) => void", text: "Called with each new number." },
      { on: "NumberField", name: "min, max, step", type: "number", initial: "none, none, 1", text: "The limits, and how far one press goes." },
      { on: "NumberField", name: "format", type: "Intl.NumberFormatOptions", text: "How the number is written, such as money or a percentage." },
      size("NumberField", '"sm" | "default" | "lg"'),
      { on: "NumberField", name: "variant", type: "Button variant", initial: '"default"', text: "The look of the two keys." },
      { on: "NumberField", name: "decreaseLabel, increaseLabel", type: "string", initial: '"Decrease", "Increase"', text: "What screen readers call the keys." },
    ],
  },
  pagination: {
    text: "A row of keys, one per page. The current page takes your theme colour. On phones the keys get smaller and Previous and Next lose their text.",
    examples: [
      { file: "pagination-demo", title: "Preview" },
      { file: "pagination-state", title: "Without links", text: "Render buttons when the page lives in state instead of the address. Here Previous and Next are icons only." },
      { file: "pagination-simple", title: "Only previous and next" },
    ],
    props: [
      { on: "PaginationLink", name: "isActive", type: "boolean", initial: "false", text: "Marks the current page." },
      { on: "PaginationLink", name: "disabled", type: "boolean", initial: "false", text: "Greys it out and takes away its link. Also for PaginationPrevious and PaginationNext." },
      { on: "PaginationLink", name: "size", type: "Button sizes", initial: '"icon-lg"', text: "How big it is. PaginationPrevious and PaginationNext start at \"lg\", and lose their text at an icon size." },
      { on: "PaginationLink", name: "render", type: "ReactElement", text: "Uses the link of your router, or a button." },
      { on: "PaginationPrevious", name: "text", type: "string", initial: '"Previous"', text: "The label. PaginationNext has one too." },
    ],
    notes: ["When you translate the text, translate the aria-label too."],
  },
  popover: {
    text: "A small card next to the key that opened it, for a few settings or a short explanation. The key stays pushed in while it is open.",
    base: "popover",
    examples: [
      { file: "popover-demo", title: "Preview" },
      { file: "popover-close", title: "With a close button" },
      { file: "popover-sides", title: "Sides" },
    ],
    props: [
      { on: "PopoverContent", name: "side", type: '"top" | "right" | "bottom" | "left"', initial: '"bottom"', text: "Where it opens. It moves when there is no room." },
      { on: "PopoverContent", name: "align", type: '"start" | "center" | "end"', initial: '"center"', text: "Which edge of the button it lines up with." },
    ],
    notes: ["To name an icon, use Tooltip. For a list of actions, use Dropdown Menu."],
  },
  progress: {
    text: "A chunky bar whose fill overshoots a little before it settles.",
    base: "progress",
    examples: [
      { file: "progress-demo", title: "Preview" },
      { file: "progress-label", title: "With a label and value" },
      { file: "progress-indeterminate", title: "Unknown amount", text: "Pass null while you do not know how much is left." },
    ],
    props: [{ on: "Progress", name: "value", type: "number | null", text: "From 0 to 100." }],
  },
  "progress-ring": {
    text: "The round sibling of Progress, for a goal or a score. What you put inside goes in the middle.",
    base: "progress",
    examples: [
      { file: "progress-ring-demo", title: "Preview" },
      { file: "progress-ring-sizes", title: "Sizes and colours" },
      { file: "progress-ring-nested", title: "Several goals", text: "Put one ring inside another. Name them next to it, because colour alone is not enough." },
      { file: "progress-ring-loading", title: "Without a value", text: "Spins while you do not know how long it takes." },
    ],
    props: [
      { on: "ProgressRing", name: "value", type: "number | null", text: "How far it is. With null it spins." },
      { on: "ProgressRing", name: "max", type: "number", initial: "100", text: "The value at which it is full." },
      { on: "ProgressRing", name: "variant", type: '"default" | "pop" | "success" | "warning"', initial: '"default"', text: "The colour." },
      { on: "ProgressRing", name: "thickness", type: "number", initial: "13", text: "How thick the ring is, as a percentage of its size." },
    ],
    notes: ["Set the size with a class such as size-20."],
  },
  questionnaire: {
    text: "Asks one question at a time, with large answers and a bar that fills up. Good for a first visit, a quiz or a short survey.",
    examples: [
      { file: "questionnaire-demo", title: "Preview" },
      { file: "questionnaire-quiz", title: "Quiz", text: "Set invalid on the question to say an answer is wrong. With shortcuts, people can answer with a key." },
      { file: "questionnaire-skip", title: "Skip, and answers of their own", text: "Leave out required, and QuestionnaireSkip appears." },
    ],
    props: [
      { on: "Questionnaire", name: "items", type: "{ name, required?, disabled?, choices? }[]", text: "The questions in order, so the first one is there before JavaScript loads." },
      { on: "Questionnaire", name: "item", type: "string", text: "The name of the question to show, when you want to decide that yourself. Goes with onItemChange." },
      { on: "Questionnaire", name: "defaultItem", type: "string", text: "The question to start at." },
      { on: "Questionnaire", name: "shortcuts", type: '"letters" | "numbers"', text: "Gives every answer a key." },
      { on: "QuestionnaireItem", name: "name", type: "string", text: "The name of its answer in the form data." },
      { on: "QuestionnaireItem", name: "required", type: "boolean", initial: "false", text: "Next only works with an answer." },
      { on: "QuestionnaireItem", name: "multiple", type: "boolean", initial: "false", text: "Allows more than one answer." },
      { on: "QuestionnaireChoice", name: "tile", type: "boolean", initial: "false", text: "Centres a picture above its name. Goes with QuestionnaireChoices className=\"grid-cols-2\"." },
      { on: "QuestionnaireItem", name: "invalid", type: "boolean", initial: "false", text: "Marks the answer as wrong and shows QuestionnaireError." },
      { on: "QuestionnaireItem", name: "disabled", type: "boolean", initial: "false", text: "Leaves the question out, for example because of an earlier answer." },
    ],
    notes: [
      "It is a real form. Read the answers in onSubmit with new FormData(event.currentTarget).",
      "The behaviour comes from @shadcn/react, so the parts match those of shadcn/ui.",
    ],
  },
  "radio-card": {
    text: "For choices that deserve room. The chosen card stays pushed halfway in, so selection never depends on colour alone.",
    base: "radio-group",
    examples: [
      { file: "radio-card-demo", title: "Preview" },
      { file: "radio-card-icons", title: "With icons", text: "Put a RadioCardIcon before the title. It takes your main colour." },
      { file: "radio-card-grid", title: "Side by side" },
    ],
    notes: ["For short choices in a form, use Radio Group."],
  },
  "radio-group": {
    text: "Small round keys for one choice out of a few. The chosen one stays pushed in.",
    base: "radio-group",
    examples: [
      { file: "radio-group-demo", title: "Preview" },
      { file: "radio-group-description", title: "With descriptions" },
    ],
    props: [
      { on: "RadioGroup", name: "value", type: "string", text: "Controls it from outside. Use defaultValue to only set the start." },
      { on: "RadioGroup", name: "onValueChange", type: "(value) => void", text: "Runs when the choice changes." },
    ],
    notes: ["Arrow keys move the choice, so the group is one Tab stop."],
  },
  rating: {
    text: "Press a star, or slide over them until it feels right. The star under your finger drops, and the new ones pop up.",
    examples: [
      { file: "rating-demo", title: "Preview" },
      { file: "rating-half", title: "Halves", text: "Set step to 0.5." },
      { file: "rating-read-only", title: "Just to show", text: "With readOnly it can show any part of a star, and lies flat." },
      { file: "rating-hearts", title: "Hearts, and sizes" },
    ],
    props: [
      { on: "Rating", name: "value", type: "number", text: "How many stars. 0 is none." },
      { on: "Rating", name: "onValueChange", type: "(value: number) => void", text: "Called with each new value, also while sliding." },
      { on: "Rating", name: "max", type: "number", initial: "5", text: "How many stars there are." },
      { on: "Rating", name: "step", type: "number", initial: "1", text: "Use 0.5 for halves." },
      { on: "Rating", name: "icon", type: '"star" | "heart"', initial: '"star"', text: "The shape. Hearts are red." },
      size("Rating", '"sm" | "default" | "lg"'),
      { on: "Rating", name: "readOnly", type: "boolean", initial: "false", text: "Only shows the value." },
      { on: "Rating", name: "getValueText", type: "(value, max) => string", initial: '"3 of 5"', text: "What a screen reader says for a value." },
    ],
    notes: ["To take a rating back, slide past the first star or press the Home key."],
  },
  resizable: {
    text: "Panels side by side or on top of each other, with a line between them that you can drag. The grip lights up while you hold it. The arrow keys work too.",
    examples: [
      { file: "resizable-demo", title: "Preview" },
      { file: "resizable-collapse", title: "A panel that closes", text: "Drag the list until it is very narrow, or press the button." },
    ],
    props: [
      { on: "ResizablePanelGroup", name: "orientation", type: '"horizontal" | "vertical"', initial: '"horizontal"', text: "Side by side, or on top of each other." },
      { on: "ResizablePanel", name: "defaultSize", type: "string | number", text: "The size at first. \"40\" is 40 percent, and the number 240 is pixels." },
      { on: "ResizablePanel", name: "minSize", type: "string | number", text: "How small it can get. There is also a maxSize." },
      { on: "ResizablePanel", name: "collapsible", type: "boolean", initial: "false", text: "Closes the panel when it gets much smaller than minSize." },
      { on: "ResizableHandle", name: "withHandle", type: "boolean", initial: "false", text: "Shows a grip on the line." },
    ],
    notes: [
      "It fills its parent, so the parent needs a height.",
      "Give each ResizableHandle an aria-label that says what it resizes.",
      "It is built on react-resizable-panels. Its documentation has all the props, and shows how to remember the sizes.",
    ],
  },
  "reward-chest": {
    text: "It wiggles until someone presses it. Then the lid springs open, and out comes whatever you put inside, with confetti.",
    examples: [
      { file: "reward-chest-demo", title: "Preview" },
      { file: "reward-chest-gift", title: "A gift", text: "The same, wrapped as a present." },
      { file: "reward-chest-locked", title: "Still locked", text: "A disabled chest is grey and sits still, until it is earned." },
    ],
    props: [
      { on: "RewardChest", name: "children", type: "ReactNode", text: "What is inside. Screen readers read it out when it opens." },
      { on: "RewardChest", name: "look", type: '"chest" | "gift"', initial: '"chest"', text: "A treasure chest, or a present with a bow." },
      { on: "RewardChest", name: "open", type: "boolean", text: "Set it yourself to remember an opened chest, or to close it again." },
      { on: "RewardChest", name: "onOpenChange", type: "(open: boolean) => void", text: "Called when someone opens it." },
      { on: "RewardChest", name: "celebrate", type: "boolean", initial: "true", text: "Throws confetti when it opens." },
      { on: "RewardChest", name: "disabled", type: "boolean", initial: "false", text: "Keeps it locked." },
      { on: "RewardChestIcon", name: "children", type: "ReactNode", text: "An icon, shown on a coin above the reward. Colour it with a class." },
    ],
  },
  "scroll-area": {
    text: "Scrolls like any other part of a page, with a rounded scrollbar that looks the same everywhere and gets thicker when you grab it.",
    base: "scroll-area",
    examples: [
      { file: "scroll-area-demo", title: "Preview" },
      { file: "scroll-area-horizontal", title: "Sideways", text: "Add a horizontal ScrollBar." },
    ],
    props: [
      { on: "ScrollBar", name: "orientation", type: '"vertical" | "horizontal"', initial: '"vertical"', text: "The direction it scrolls in. The vertical one is already there." },
    ],
    notes: ["Give it a height, or a max height on the viewport, or there is nothing to scroll."],
  },
  select: {
    text: "The key stays pushed in while its list is open. Type a letter to jump to an option.",
    base: "select",
    examples: [
      { file: "select-demo", title: "Preview" },
      { file: "select-groups", title: "Groups" },
      { file: "select-states", title: "Small, invalid and disabled" },
    ],
    props: [
      { on: "Select", name: "items", type: "{ value, label }[]", text: "Needed when a label differs from its value, so the button can show the label." },
      { on: "SelectTrigger", name: "size", type: '"default" | "sm"', initial: '"default"', text: "How tall the button is." },
      { on: "SelectContent", name: "alignItemWithTrigger", type: "boolean", initial: "false", text: "Opens with the chosen option on top of the button, as macOS does." },
    ],
  },
  separator: {
    text: "A soft line between two things that sit close together. Often a little space does the same, so try that first.",
    base: "separator",
    examples: [
      { file: "separator-demo", title: "Preview" },
      { file: "separator-text", title: "With a word in the middle" },
    ],
    props: [
      { on: "Separator", name: "orientation", type: '"horizontal" | "vertical"', initial: '"horizontal"', text: "Which way the line runs. A vertical one needs a flex row around it." },
    ],
  },
  sheet: {
    text: "A card that slides in from a side of the screen, for longer forms, filters or a basket. It floats a little off the sides, so you keep seeing its edge.",
    base: "dialog",
    examples: [
      { file: "sheet-demo", title: "Preview" },
      { file: "sheet-sides", title: "Sides" },
      { file: "sheet-scroll", title: "Long content", text: "Let only the middle scroll, so the title and button stay in view." },
    ],
    props: [
      { on: "SheetContent", name: "side", type: '"top" | "right" | "bottom" | "left"', initial: '"right"', text: "Where it slides in from." },
      { on: "SheetContent", name: "showCloseButton", type: "boolean", initial: "true", text: "Shows the cross in the corner." },
    ],
    notes: ["For a short question or form, use Dialog."],
  },
  sidebar: {
    text: "The main menu of an app, down the side of the screen. It can shrink to a row of icons or slide away, and on a phone it is a drawer you can swipe shut.",
    examples: [
      { file: "sidebar-demo", title: "Preview", full: true },
      { file: "sidebar-floating", title: "Floating", text: "A raised card of its own. This one slides off the screen when you close it.", full: true },
      { file: "sidebar-inset", title: "Inset, with folders", text: "Here the page is the raised card. Folders are made with Collapsible.", full: true },
    ],
    props: [
      { on: "Sidebar", name: "collapsible", type: '"offcanvas" | "icon" | "none"', initial: '"offcanvas"', text: "What closing does: slide it away, or leave the icons." },
      { on: "Sidebar", name: "variant", type: '"sidebar" | "floating" | "inset"', initial: '"sidebar"', text: "Flat against the side, a raised card, or flat next to a raised page." },
      { on: "Sidebar", name: "side", type: '"left" | "right"', initial: '"left"', text: "For the right, put it after SidebarInset." },
      { on: "SidebarProvider", name: "defaultOpen", type: "boolean", initial: "true", text: "Whether it starts open. The last choice is kept in a cookie called sidebar_state." },
      { on: "SidebarMenuButton", name: "isActive", type: "boolean", initial: "false", text: "Marks the page people are on." },
      { on: "SidebarMenuButton", name: "tooltip", type: "string", text: "Names the icon once the sidebar has shrunk." },
      { on: "SidebarMenuButton", name: "size", type: '"default" | "sm" | "lg"', initial: '"default"', text: "How big it is. The large one has room for a picture." },
      { on: "SidebarMenuButton", name: "render", type: "ReactElement", text: "Use it for links, such as render={<Link href=\"/\" />}." },
      { on: "SidebarMenuAction", name: "showOnHover", type: "boolean", initial: "false", text: "Hides it until the mouse is on the row." },
    ],
    notes: [
      "Ctrl B, or ⌘ B on a Mac, opens and closes it. useSidebar gives you the same from your own code.",
      "To remember the choice, read the cookie in your layout and pass it on as defaultOpen.",
    ],
  },
  skeleton: {
    text: "Grey shapes in the layout of what is loading, so the page does not jump when it arrives.",
    examples: [
      { file: "skeleton-demo", title: "Preview" },
      { file: "skeleton-card", title: "Card", text: "Mark the container with aria-busy, so screen readers know to wait." },
    ],
  },
  slider: {
    text: "The thumb is a small key that stands above the track and drops level with it while you drag.",
    base: "slider",
    examples: [
      { file: "slider-demo", title: "Preview" },
      { file: "slider-range", title: "Range", text: "Pass two values. Name each thumb with getAriaLabel." },
      { file: "slider-value", title: "Steps, with the value shown" },
      { file: "slider-vertical", title: "Vertical" },
    ],
    props: [
      { on: "Slider", name: "value", type: "number | number[]", text: "One number for one thumb, an array for several." },
      { on: "Slider", name: "min, max, step", type: "number", initial: "0, 100, 1", text: "The limits, and how far one move goes." },
      { on: "Slider", name: "getAriaLabel", type: "(index) => string", text: "Names each thumb of a range." },
      { on: "Slider", name: "getAriaValueText", type: "(formatted, value, index) => string", text: "What a screen reader says for a value, such as 15 minutes." },
    ],
  },
  sonner: {
    text: "Toasts from the sonner package, dressed like ours. Pick this one when your project already uses sonner, and Toast when you start fresh.",
    uses: { name: "Sonner", href: "https://sonner.emilkowal.ski/toast" },
    setup: {
      text: "Put Toaster in your app once. After that, call toast from the sonner package anywhere.",
      code: `import { Toaster } from "@/components/ui/sonner"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}`,
    },
    examples: [
      { file: "sonner-demo", title: "Preview" },
      { file: "sonner-types", title: "Status" },
      { file: "sonner-action", title: "With undo" },
      { file: "sonner-promise", title: "Loading, then done", text: "Pass a promise and the message changes when it settles." },
      { file: "sonner-position", title: "Somewhere else", text: "Each toast can pick its own place, and have a key to close it." },
    ],
    props: [
      { on: "Toaster", name: "position", type: '"bottom-right" | "top-center" | …', initial: '"bottom-right"', text: "Where toasts show up." },
      { on: "Toaster", name: "closeButton", type: "boolean", initial: "false", text: "Adds a key to close each toast." },
      { on: "Toaster", name: "expand", type: "boolean", initial: "false", text: "Shows them all below each other, instead of as a stack." },
      { on: "toast", name: "description", type: "ReactNode", text: "A second line with more detail." },
      { on: "toast", name: "action, cancel", type: "{ label, onClick }", text: "Adds a button, for example Undo." },
      { on: "toast", name: "duration", type: "number", initial: "4000", text: "How long it stays, in milliseconds. Use Infinity to keep it." },
    ],
    notes: ["You do not need theme or richColors here. The colours come from your own theme, in light and dark."],
  },
  "sortable-list": {
    text: "Drag a row by its handle and the others make room. It works with a mouse, a finger and the arrow keys, and scrolls along near the edge of the screen.",
    examples: [
      { file: "sortable-list-demo", title: "Preview" },
      { file: "sortable-list-rows", title: "With a switch and the handle on the right" },
    ],
    props: [
      { on: "SortableList", name: "value", type: "string[]", text: "The order, as one id per row." },
      { on: "SortableList", name: "onValueChange", type: "(value: string[]) => void", text: "Runs with the new order when you let go." },
      { on: "SortableList", name: "hint", type: "string", text: "What screen readers say about the handles." },
      { on: "SortableList", name: "getMovedText", type: "(label, place, count) => string", text: "What screen readers say after a move with the keyboard." },
      { on: "SortableItem", name: "value", type: "string", text: "The id of the row. Use it as the key too." },
      { on: "SortableItem", name: "label", type: "string", text: "What screen readers call the row." },
    ],
    notes: ["Escape puts the row back while you are dragging."],
  },
  spinner: {
    text: "Three dots that hop in turn. It takes the size and colour of an icon, so it fits wherever an icon does.",
    examples: [
      { file: "spinner-demo", title: "Preview" },
      { file: "spinner-inline", title: "Inside other components" },
    ],
    notes: ["When you know how much is left, use Progress. When you know the layout, use Skeleton."],
  },
  stepper: {
    text: "For something with a few steps, such as an order or signing up. A step that is done becomes a key, so people can go back to it.",
    examples: [
      { file: "stepper-demo", title: "Preview" },
      { file: "stepper-vertical", title: "From top to bottom", text: "With more room for text. Without onValueChange nothing can be pressed." },
    ],
    props: [
      { on: "Stepper", name: "value", type: "number", text: "The step you are on, counting from 1. One past the last means all is done." },
      { on: "Stepper", name: "onValueChange", type: "(value: number) => void", text: "Runs when someone goes back to a step. Leave it out to only show them." },
      { on: "Stepper", name: "orientation", type: '"horizontal" | "vertical"', initial: '"horizontal"', text: "Which way the steps go." },
      { on: "StepperItem", name: "step", type: "number", text: "Which step it is, counting from 1." },
      { on: "StepperItem", name: "doneLabel", type: "string", initial: '"Done"', text: "What screen readers say before a step that is done." },
    ],
    notes: ["From left to right, keep it to four steps with short names. Otherwise use a vertical one."],
  },
  streak: {
    text: "Shows how many days in a row someone came back. The flame flickers while the streak is alive, and goes grey when there is still something to do today.",
    examples: [
      { file: "streak-demo", title: "Preview", text: "Press the button and today is added." },
      { file: "streak-frozen", title: "Missed and frozen days" },
      { file: "streak-small", title: "Small, for a header" },
    ],
    props: [
      { on: "StreakFlame", name: "lit", type: "boolean", initial: "true", text: "Whether it burns. Set the size with a class such as h-8." },
      { on: "StreakDay", name: "state", type: '"done" | "frozen" | "missed" | "upcoming"', initial: '"upcoming"', text: "What happened that day." },
      { on: "StreakDay", name: "today", type: "boolean", initial: "false", text: "Puts a ring around it." },
      { on: "StreakDay", name: "label", type: "string", text: "What screen readers say, such as Monday, done." },
    ],
  },
  switch: {
    text: "The thumb is a tiny keycap that stretches towards the other side while you hold it. For settings that apply right away.",
    base: "switch",
    examples: [
      { file: "switch-demo", title: "Preview" },
      { file: "switch-sizes", title: "Sizes and disabled" },
    ],
    props: [
      { on: "Switch", name: "size", type: '"default" | "sm"', initial: '"default"', text: "How big it is." },
      { on: "Switch", name: "checked", type: "boolean", text: "Controls it from outside. Use defaultChecked to only set the start." },
      { on: "Switch", name: "onCheckedChange", type: "(checked: boolean) => void", text: "Runs when it changes." },
    ],
  },
  table: {
    text: "Rows and columns on a raised card. When it is wider than the screen it scrolls sideways by itself.",
    examples: [
      { file: "table-demo", title: "Preview" },
      { file: "table-selection", title: "Selecting rows", text: "Set data-state to selected on a row to colour it." },
      { file: "table-card", title: "Inside a Card", text: "Put it straight in the Card, not in CardContent. It then runs from side to side without a frame of its own." },
    ],
    props: [
      { on: "TableRow", name: "data-state", type: '"selected"', text: "Colours the row." },
    ],
    notes: ["Align numbers to the right and add tabular-nums, so the digits line up."],
  },
  tabs: {
    text: "One keycap slides under the label you pick.",
    base: "tabs",
    examples: [
      { file: "tabs-demo", title: "Preview" },
      { file: "tabs-line", title: "Line" },
      { file: "tabs-vertical", title: "Vertical" },
    ],
    props: [
      variant("TabsList", '"default" | "line"', '"default"', "A sliding keycap, or a line under the label."),
      { on: "Tabs", name: "orientation", type: '"horizontal" | "vertical"', initial: '"horizontal"', text: "Vertical puts the labels beside the content." },
    ],
  },
  textarea: {
    text: "Sunk in like Input, and grows with what you type.",
    examples: [
      { file: "textarea-demo", title: "Preview" },
      { file: "textarea-field", title: "With a character limit" },
    ],
    notes: ["To stop it growing, add a height such as h-32, or a limit such as max-h-60."],
  },
  "time-picker": {
    text: "Spin the wheels, press a number or type it. On a computer it opens next to the field, and on a phone it slides up as a bottom sheet.",
    examples: [
      { file: "time-picker-demo", title: "Preview" },
      { file: "time-picker-24h", title: "24 hours and other languages", text: "The language decides whether there is AM and PM. Set hour12 to decide it yourself." },
    ],
    props: [
      { on: "TimePicker", name: "value", type: "string", text: "The time in 24 hours, such as 19:30. Use defaultValue to let it keep track by itself." },
      { on: "TimePicker", name: "onValueChange", type: "(value: string) => void", text: "Runs on every change." },
      { on: "TimePicker", name: "minuteStep", type: "number", initial: "5", text: "The minutes between two choices." },
      { on: "TimePicker", name: "startAt", type: "string", initial: '"09:00"', text: "Where the wheels stand while there is no time yet." },
      { on: "TimePicker", name: "locale", type: "string", initial: '"en-US"', text: "The language, such as en-GB or id." },
      { on: "TimePicker", name: "hour12", type: "boolean", text: "With AM and PM. Follows the language if you leave it out." },
      { on: "TimePicker", name: "title", type: "string", text: "The heading of the sheet. Uses the placeholder if you leave it out." },
      { on: "TimePicker", name: "doneLabel", type: "string", initial: '"Done"', text: "The key that closes it." },
      { on: "TimePicker", name: "name", type: "string", text: "Sends the time along with a form." },
    ],
  },
  toast: {
    text: "Short messages that stack in the corner. Hover to spread them out, swipe to dismiss.",
    base: "toast",
    setup: {
      text: "Wrap your app in Toaster once. After that, call toast from anywhere, even outside React.",
      code: `import { Toaster } from "@/components/ui/toast"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Toaster>{children}</Toaster>
      </body>
    </html>
  )
}`,
    },
    examples: [
      { file: "toast-demo", title: "Preview" },
      { file: "toast-types", title: "Status" },
      { file: "toast-action", title: "With undo" },
      { file: "toast-promise", title: "Loading, then done", text: "Pass a promise and the message changes when it settles." },
    ],
    props: [
      { on: "toast.add", name: "title, description", type: "ReactNode", text: "What happened, and what to do about it." },
      { on: "toast.add", name: "type", type: '"success" | "info" | "warning" | "error" | "loading"', text: "Picks the icon and its colour." },
      { on: "toast.add", name: "actionProps", type: "button props", text: "Adds a button, for example Undo." },
      { on: "toast.add", name: "timeout", type: "number", initial: "5000", text: "How long it stays, in milliseconds. Use 0 to keep it." },
    ],
  },
  toggle: {
    text: "A key that keeps its colour until you press it again. For turning one thing on or off inside a toolbar.",
    base: "toggle",
    examples: [
      { file: "toggle-demo", title: "Preview" },
      { file: "toggle-outline", title: "Outline, with text" },
      { file: "toggle-sizes", title: "Sizes" },
    ],
    props: [
      variant("Toggle", '"default" | "outline"', '"default"', "Filled when on, or only outlined."),
      size("Toggle", '"default" | "sm" | "lg"'),
      { on: "Toggle", name: "pressed", type: "boolean", text: "Controls it from outside. Use defaultPressed to only set the start." },
      { on: "Toggle", name: "onPressedChange", type: "(pressed: boolean) => void", text: "Runs when it changes." },
    ],
  },
  "toggle-group": {
    text: "A row of keys for one choice, or several.",
    base: "toggle-group",
    examples: [
      { file: "toggle-group-demo", title: "Preview" },
      { file: "toggle-group-multiple", title: "Several choices" },
      { file: "toggle-group-joined", title: "Joined", text: "Set spacing to 0 and the keys share one shape." },
    ],
    props: [
      { on: "ToggleGroup", name: "multiple", type: "boolean", initial: "false", text: "Lets more than one key be on." },
      { on: "ToggleGroup", name: "value", type: "string[]", text: "The keys that are on. Always an array, even for one choice." },
      { on: "ToggleGroup", name: "spacing", type: "number", initial: "2", text: "The gap, in the spacing units of Tailwind." },
      { on: "ToggleGroup", name: "variant, size", type: "Toggle variants and sizes", text: "Applies to every key in the group." },
    ],
  },
  tooltip: {
    text: "Pops up on hover or keyboard focus to name an icon. Touch screens never show it, so keep an aria-label too.",
    base: "tooltip",
    setup: {
      text: "Wrap your app in TooltipProvider once, so all tooltips share one delay.",
      code: `import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}`,
    },
    examples: [
      { file: "tooltip-demo", title: "Preview" },
      { file: "tooltip-sides", title: "Sides" },
    ],
    props: [
      { on: "TooltipProvider", name: "delay", type: "number", initial: "200", text: "How long to wait before showing, in milliseconds." },
      { on: "TooltipContent", name: "side", type: '"top" | "right" | "bottom" | "left"', initial: '"top"', text: "Where it shows. It flips when there is no room." },
    ],
  },
  tour: {
    text: "Lights up one part of the page after another, with a card that tells what it is for. It scrolls to a part that is out of sight.",
    examples: [
      { file: "tour-demo", title: "Preview" },
    ],
    props: [
      { on: "Tour", name: "steps", type: "TourStep[]", text: "What to show. Each step has a title, and may have a description, a target and a side." },
      { on: "TourStep", name: "target", type: "string | RefObject", text: "A selector such as #streak, or a ref. Without it the card is in the middle." },
      { on: "Tour", name: "open", type: "boolean", text: "Whether it is showing. It always starts at the first step." },
      { on: "Tour", name: "onOpenChange", type: "(open: boolean) => void", text: "Runs when it ends, or when someone skips it." },
      { on: "Tour", name: "onFinish", type: "() => void", text: "Runs only when someone reaches the end." },
      { on: "Tour", name: "labels", type: "object", text: "The words on the keys: next, back, done and close." },
    ],
    notes: ["Keep it to four or five steps, and remember that someone has seen it, so it does not come back every time."],
  },
  trace: {
    text: "What an assistant or a long task is doing, step by step. Every step has a round badge in the colour of its status, and can hide details.",
    base: "collapsible",
    examples: [
      { file: "trace-demo", title: "Preview" },
      { file: "trace-steps", title: "All steps under one line", text: "A step can also be a link." },
    ],
    props: [
      { on: "TraceLine", name: "status", type: '"pending" | "running" | "done" | "error"', text: "The colour of the badge and the text. Leave it out for a neutral step." },
      { on: "TraceCollapsible", name: "defaultOpen", type: "boolean", initial: "false", text: "Whether the details are open at first." },
      { on: "TraceCollapsible", name: "open", type: "boolean", text: "Opens and closes it from your own code. Goes with onOpenChange." },
    ],
    notes: ["Put role=\"status\" on the step that is running, so screen readers mention it."],
  },
  typography: {
    text: "Titles, text, lists and quotes that look like the rest. Use Typography for one part, or Prose for a whole article at once.",
    examples: [
      { file: "typography-demo", title: "Preview" },
      { file: "typography-variants", title: "Sizes" },
      { file: "typography-code", title: "Steps with code" },
      { file: "typography-prose", title: "From Markdown", text: "Prose styles every tag inside, so it also works on text you did not write in React." },
    ],
    props: [
      variant("Typography", '"h1" | "h2" | "h3" | "h4" | "p" | "lead" | "large" | "small" | "muted" | "blockquote" | "ul" | "ol" | "code" | "link"', '"p"', "How it looks. It also picks the tag."),
      { on: "Typography", name: "render", type: "ReactElement", text: "Another tag for the same look, such as a big title that is an h2." },
    ],
    notes: ["Use one h1 on a page and do not skip levels. People with a screen reader jump from title to title."],
  },
}

/** The examples that have a page of their own, at /view. */
export const FULL_SCREEN = COMPONENTS.flatMap(({ name, title: component }) =>
  DOCS[name].examples
    .filter((example) => example.full)
    .map(({ file, title }) => ({ file, title, component }))
)

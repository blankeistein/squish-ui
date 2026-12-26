/** Sample chats. Swap this file for your own server. */

export type Person = { id: string; name: string; emoji: string; color: string }

export type SharedFile = {
  name: string
  size: string
  /** Shown as a picture instead of a card. */
  image?: boolean
  url?: string
}

export type Message = {
  id: string
  /** A person, or `me`. */
  from: string
  text?: string
  files?: SharedFile[]
  day: string
  time: string
  /** Emoji, with who used it. */
  reactions?: Record<string, string[]>
  /** The message this one answers. */
  replyTo?: string
  /** Ready answers to pick from. */
  choices?: string[]
  /** Only for your own messages. */
  read?: boolean
}

/** What someone says back. In an app of your own, this comes from the server. */
export type Reply = { from: string; text: string; choices?: string[]; reaction?: string }

export type Chat = {
  id: string
  name: string
  emoji: string
  color: string
  people: string[]
  online?: boolean
  muted?: boolean
  unread: number
  messages: Message[]
  replies: Reply[]
  /** How many of the replies have been used. */
  used: number
  /** Who is typing right now. */
  typing?: string
}

export const EMOJI = [
  "😀", "😂", "🥰", "😎", "🤔", "😴", "🥳", "😭",
  "👍", "👏", "🙏", "💪", "🔥", "✨", "🎉", "❤️",
  "🏕️", "🍕", "☕", "🍪", "🌻", "🌧️", "🚲", "🎸",
]
export const REACTIONS = ["❤️", "👍", "😂", "😮", "🎉"]

export const PEOPLE: Record<string, Person> = {
  bruno: { id: "bruno", name: "Bruno", emoji: "🐻", color: "bg-warning" },
  cleo: { id: "cleo", name: "Cleo", emoji: "🦊", color: "bg-pop" },
  otto: { id: "otto", name: "Otto", emoji: "🦉", color: "bg-success" },
  pizza: { id: "pizza", name: "Pizza Corner", emoji: "🍕", color: "bg-destructive" },
}

const say = (
  id: string,
  from: string,
  when: `${string} ${string}`,
  text: string | undefined,
  more?: Partial<Message>
): Message => {
  const [day, time] = when.split(" ")
  return { id, from, day, time, text, ...(from === "me" && { read: true }), ...more }
}

export const CHATS: Chat[] = [
  {
    id: "camping",
    name: "Camping crew",
    emoji: "🏕️",
    color: "bg-(--chart-3)",
    people: ["bruno", "cleo", "otto"],
    unread: 0,
    used: 0,
    messages: [
      say("a1", "bruno", "Friday 18:02", "The lake or the forest this time?"),
      say("a2", "cleo", "Friday 18:05", "Lake! I want to wake up next to the water", {
        reactions: { "❤️": ["bruno", "me"] },
      }),
      say("a3", "otto", "Friday 18:06", "The forest has owls"),
      say("a4", "otto", "Friday 18:06", "I am just saying"),
      say("a5", "me", "Friday 18:11", "The lake has a forest around it, so everybody wins", {
        reactions: { "🎉": ["bruno", "cleo", "otto"] },
      }),
      say("a6", "bruno", "Yesterday 9:30", "I made a list, so nobody forgets the marshmallows again", {
        files: [{ name: "Packing list.pdf", size: "PDF, 240 KB" }],
      }),
      say("a7", "cleo", "Yesterday 9:34", "That was one time!", { replyTo: "a6" }),
      say("a8", "me", "Yesterday 9:41", "I bring the big tent and the guitar"),
      say("a9", "cleo", "Yesterday 9:42", "Can you play more than three songs by now?", {
        reactions: { "😂": ["bruno", "otto"] },
      }),
    ],
    replies: [
      { from: "cleo", text: "Ha, deal. I will bring earplugs just in case", reaction: "😂" },
      { from: "otto", text: "Who is driving?" },
      { from: "bruno", text: "Me! I pick everyone up at eight. Snacks are in the front" },
      { from: "otto", text: "Eight in the morning? Owls do not do mornings" },
      { from: "cleo", text: "Then you sleep in the car", reaction: "👍" },
    ],
  },
  {
    id: "cleo",
    name: "Cleo",
    emoji: "🦊",
    color: "bg-pop",
    people: ["cleo"],
    online: true,
    unread: 2,
    used: 0,
    messages: [
      say("b1", "me", "Yesterday 20:15", "How did the audition go?"),
      say("b2", "cleo", "Yesterday 21:03", "I forgot the second verse, so I whistled it"),
      say("b3", "cleo", "Yesterday 21:03", "They loved it 😅"),
    ],
    replies: [
      { from: "cleo", text: "I know, right? I start on Monday", reaction: "🎉" },
      { from: "cleo", text: "You have to come to the first show. I saved you a seat in the front" },
      { from: "cleo", text: "Bring Otto, he claps the loudest", reaction: "❤️" },
    ],
  },
  {
    id: "pizza",
    name: "Pizza Corner",
    emoji: "🍕",
    color: "bg-destructive",
    people: ["pizza"],
    online: true,
    unread: 1,
    used: 0,
    messages: [
      say("c1", "pizza", "Yesterday 18:00", "Hi there! The oven is hot. What can we make for you?", {
        choices: ["Margherita", "Mushroom", "Surprise me"],
      }),
    ],
    replies: [
      { from: "pizza", text: "Good choice! Which size?", choices: ["Small", "Medium", "Huge"] },
      { from: "pizza", text: "And where should it go?", choices: ["To my door", "I pick it up"] },
      { from: "pizza", text: "It is in the oven. Ready in 15 minutes 🔥", reaction: "👍" },
      {
        from: "pizza",
        text: "Still hungry? What can we make for you?",
        choices: ["Margherita", "Mushroom", "Surprise me"],
      },
    ],
  },
  {
    id: "otto",
    name: "Otto",
    emoji: "🦉",
    color: "bg-success",
    people: ["otto"],
    muted: true,
    unread: 0,
    used: 0,
    messages: [
      say("d1", "otto", "Thursday 23:48", "Are you awake?"),
      say("d2", "me", "Friday 7:15", "I am now"),
      say("d3", "otto", "Friday 7:16", "Good. I am going to bed"),
      say("d4", "me", "Friday 7:20", "🌙"),
    ],
    replies: [
      { from: "otto", text: "Hoo is it?" },
      { from: "otto", text: "Sorry. I had to", reaction: "😂" },
      { from: "otto", text: "Send me the name of that book, I have a long night ahead" },
    ],
  },
]

/** One line about a message, for the list and for quotes. */
export const summaryOf = ({ text, files = [] }: Message) =>
  text || (files.length > 1 ? `${files.length} files` : (files[0]?.name ?? ""))

// Written as text, because older TypeScript settings refuse the u of a literal.
const BIG_EMOJI = new RegExp(
  "^(?:\\p{Extended_Pictographic}(?:\\uFE0F|\\p{Emoji_Modifier}|\\u200D\\p{Extended_Pictographic})*\\s*){1,3}$",
  "u"
)

/** Up to three emoji and nothing else are shown big. */
export const isBigEmoji = (text: string) => BIG_EMOJI.test(text)

export function sizeText(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 ** 2) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`
}

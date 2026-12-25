import { ScrollArea, ScrollBar } from "@/registry/squish/ui/scroll-area"

const shelves = [
  { name: "Poetry", fill: "bg-primary text-primary-foreground" },
  { name: "Cooking", fill: "bg-pop text-pop-foreground" },
  { name: "Travel", fill: "bg-success text-success-foreground" },
  { name: "Comics", fill: "bg-destructive text-destructive-foreground" },
  { name: "Gardening", fill: "bg-secondary text-secondary-foreground" },
]

export default function Example() {
  return (
    <ScrollArea className="w-full max-w-md rounded-(--radius) border-2 border-border bg-card">
      <ul className="flex w-max gap-3 p-4 pb-7">
        {shelves.map((shelf) => (
          <li
            key={shelf.name}
            className={`flex h-40 w-28 items-end rounded-[calc(var(--radius)*0.7)] p-3 font-bold ${shelf.fill}`}
          >
            {shelf.name}
          </li>
        ))}
      </ul>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

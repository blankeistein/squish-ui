import { ScrollArea } from "@/registry/squish/ui/scroll-area"

const birds = [
  "Blackbird", "Blue tit", "Chaffinch", "Collared dove", "Crow", "Goldfinch",
  "Great tit", "Greenfinch", "House sparrow", "Jackdaw", "Jay", "Kestrel",
  "Kingfisher", "Magpie", "Nuthatch", "Robin", "Starling", "Wren",
]

export default function Example() {
  return (
    <ScrollArea className="h-72 w-64 rounded-(--radius) border-2 border-border bg-card">
      <div className="p-4 pr-7">
        <h3 className="pb-2 font-extrabold">Birds in the park</h3>
        <ul className="divide-y-2 divide-border font-medium">
          {birds.map((bird) => (
            <li key={bird} className="py-2.5">{bird}</li>
          ))}
        </ul>
      </div>
    </ScrollArea>
  )
}

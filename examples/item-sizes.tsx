import { FileTextIcon } from "lucide-react"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/squish/ui/item"

const sizes = [
  { size: "default", file: "Lease.pdf" },
  { size: "sm", file: "Invoice.pdf" },
  { size: "xs", file: "Ticket.pdf" },
] as const

export default function Example() {
  return (
    <ItemGroup className="max-w-sm">
      {sizes.map(({ size, file }) => (
        <Item key={size} variant="muted" size={size}>
          <ItemMedia variant="icon">
            <FileTextIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{file}</ItemTitle>
            {size !== "xs" && <ItemDescription>Added yesterday</ItemDescription>}
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  )
}

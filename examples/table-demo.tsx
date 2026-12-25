import { Badge } from "@/registry/squish/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/squish/ui/table"

const orders = [
  { item: "Oat latte", status: "Ready", variant: "success", price: "$3.90" },
  { item: "Scone", status: "Baking", variant: "warning", price: "$4.20" },
  { item: "Matcha", status: "Queued", variant: "secondary", price: "$5.10" },
] as const

export default function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.item}>
            <TableCell className="font-bold">{order.item}</TableCell>
            <TableCell>
              <Badge variant={order.variant}>{order.status}</Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">{order.price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right tabular-nums">$13.20</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

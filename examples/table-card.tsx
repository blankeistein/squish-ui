import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/squish/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/squish/ui/table"

const books = [
  { title: "The Summer Book", author: "Tove Jansson", pages: 184 },
  { title: "Piranesi", author: "Susanna Clarke", pages: 272 },
  { title: "Kitchen", author: "Banana Yoshimoto", pages: 160 },
]

export default function Example() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Reading list</CardTitle>
        <CardDescription>9 books, 3 on each page</CardDescription>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Author</TableHead>
            <TableHead className="text-right">Pages</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {books.map((book) => (
            <TableRow key={book.title}>
              <TableCell className="font-bold">{book.title}</TableCell>
              <TableCell>{book.author}</TableCell>
              <TableCell className="text-right tabular-nums">{book.pages}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <CardFooter>
        <Pagination aria-label="Reading list pages">
          <PaginationContent className="w-full justify-between">
            <PaginationItem>
              <PaginationPrevious href="#books-1" size="default" disabled />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#books-2" size="default" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardFooter>
    </Card>
  )
}

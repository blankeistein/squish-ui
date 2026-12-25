import { Button } from "@/registry/squish/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/squish/ui/dialog"
import { Field, FieldLabel } from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Rename board</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename board</DialogTitle>
          <DialogDescription>Everyone on the board sees the new name.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="board">Name</FieldLabel>
          <Input id="board" defaultValue="Summer trip" autoComplete="off" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

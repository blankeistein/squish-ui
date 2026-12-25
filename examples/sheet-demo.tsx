import { Button } from "@/registry/squish/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/squish/ui/sheet"
import { Textarea } from "@/registry/squish/ui/textarea"

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>Edit profile</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your profile</SheetTitle>
          <SheetDescription>Friends see this next to your name.</SheetDescription>
        </SheetHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="profile-name">Name</FieldLabel>
            <Input id="profile-name" defaultValue="Cleo" autoComplete="off" />
          </Field>
          <Field>
            <FieldLabel htmlFor="profile-about">About you</FieldLabel>
            <Textarea id="profile-about" defaultValue="Naps, yarn and tuna." />
          </Field>
        </FieldGroup>
        <SheetFooter>
          <SheetClose render={<Button />}>Save</SheetClose>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

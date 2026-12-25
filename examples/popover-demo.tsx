"use client"

import { Button } from "@/registry/squish/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/squish/ui/popover"

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Photo size</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Photo size</PopoverTitle>
          <PopoverDescription>In pixels. We keep the original too.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup className="grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor="photo-width">Width</FieldLabel>
            <Input id="photo-width" defaultValue="1200" inputMode="numeric" />
          </Field>
          <Field>
            <FieldLabel htmlFor="photo-height">Height</FieldLabel>
            <Input id="photo-height" defaultValue="800" inputMode="numeric" />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}

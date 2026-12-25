"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/squish/ui/collapsible"
import { Field, FieldLabel } from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"

export default function Example() {
  const [open, setOpen] = React.useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm">
      <Field>
        <FieldLabel htmlFor="list-name">List name</FieldLabel>
        <Input id="list-name" defaultValue="Picnic" />
      </Field>
      <CollapsibleContent>
        <Field>
          <FieldLabel htmlFor="list-note">Note</FieldLabel>
          <Input id="list-note" placeholder="Bring a blanket" />
        </Field>
      </CollapsibleContent>
      <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="mt-3 -ml-3 px-3" />}>
        {open ? "Fewer options" : "More options"}
      </CollapsibleTrigger>
    </Collapsible>
  )
}

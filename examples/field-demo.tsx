"use client"

import { Button } from "@/registry/squish/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/squish/ui/field"
import { Input } from "@/registry/squish/ui/input"
import { Textarea } from "@/registry/squish/ui/textarea"

export default function Example() {
  return (
    <form className="w-full max-w-sm" onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="cafe-name">Café name</FieldLabel>
          <Input id="cafe-name" placeholder="Corner Beans" autoComplete="off" />
        </Field>
        <Field>
          <FieldLabel htmlFor="cafe-about">About</FieldLabel>
          <Textarea
            id="cafe-about"
            placeholder="What makes it special?"
            aria-describedby="cafe-about-help"
          />
          <FieldDescription id="cafe-about-help">
            Two or three sentences are plenty.
          </FieldDescription>
        </Field>
        <Button type="submit">Add café</Button>
      </FieldGroup>
    </form>
  )
}

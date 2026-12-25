"use client"

import * as React from "react"

import { Field, FieldDescription, FieldLabel } from "@/registry/squish/ui/field"
import { Textarea } from "@/registry/squish/ui/textarea"

export default function Example() {
  const [text, setText] = React.useState("The soup was lovely.")
  const tooLong = text.length > 60

  return (
    <Field data-invalid={tooLong} className="max-w-sm">
      <FieldLabel htmlFor="review">Your review</FieldLabel>
      <Textarea
        id="review"
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-invalid={tooLong}
        aria-describedby="review-help"
      />
      <FieldDescription id="review-help" className="tabular-nums">
        {tooLong ? `${text.length - 60} characters too many` : `${60 - text.length} characters left`}
      </FieldDescription>
    </Field>
  )
}

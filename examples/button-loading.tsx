"use client"

import * as React from "react"

import { Button } from "@/registry/squish/ui/button"
import { Spinner } from "@/registry/squish/ui/spinner"

export default function Example() {
  const [saving, setSaving] = React.useState(false)

  function save() {
    setSaving(true)
    setTimeout(() => setSaving(false), 2000)
  }

  return (
    <Button disabled={saving} onClick={save}>
      {saving && <Spinner />}
      {saving ? "Saving" : "Save changes"}
    </Button>
  )
}

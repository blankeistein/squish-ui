"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"

export function CopyButton({
  text,
  children,
  ...props
}: { text: string } & React.ComponentProps<typeof Button>) {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("copied")
    } catch {
      setState("failed")
    }
    setTimeout(() => setState("idle"), 1600)
  }

  return (
    <Button onClick={copy} {...props}>
      {state === "copied" ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : children}
      </span>
    </Button>
  )
}

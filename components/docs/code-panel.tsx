"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/registry/squish/ui/button"

/** Copies `code`, and says so. Fits in the corner of a code block. */
export function CopyCode({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = React.useState<boolean | null>(null)

  async function copy() {
    let ok = true
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      ok = false
    }
    setCopied(ok)
    setTimeout(() => setCopied(null), 1600)
  }

  return (
    <Button size="xs" variant="outline" onClick={copy} className={className}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite" className="max-sm:sr-only">
        {copied === null ? "Copy" : copied ? "Copied" : "Copy failed"}
      </span>
    </Button>
  )
}

/** Long code starts folded, so the page stays about the component. */
export function CodePanel({
  code,
  html,
  className,
}: {
  code: string
  html: string
  className?: string
}) {
  const long = code.split("\n").length > 9
  const [open, setOpen] = React.useState(!long)
  const id = React.useId()

  return (
    <div className={cn("relative bg-card text-card-foreground", className)}>
      <div className="flex items-start">
        <pre
          id={id}
          tabIndex={open ? 0 : undefined}
          className={cn(
            "min-w-0 flex-1 overflow-x-auto p-5 font-mono text-sm leading-relaxed font-normal focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring",
            !open && "max-h-40 overflow-hidden mask-b-from-20%"
          )}
        >
          <code dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
        <CopyCode code={code} className="mx-3 mt-3 shrink-0" />
      </div>
      {long && (
        <div className={cn("flex justify-center pb-5", !open && "absolute inset-x-0 bottom-0")}>
          <Button
            size="sm"
            variant="secondary"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
          >
            {open ? "Hide code" : "Show code"}
          </Button>
        </div>
      )}
    </div>
  )
}

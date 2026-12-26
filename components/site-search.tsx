"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { SearchIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { Kbd, KbdGroup } from "@/registry/squish/ui/kbd"

const load = () => import("./search-dialog")
const SearchDialog = dynamic(load, { ssr: false })

const never = () => () => {}
const onApple = () => /mac|iphone|ipad/i.test(navigator.platform)

/** Searches the site. Opens with its button, with Ctrl+K and with a slash. */
export function SiteSearch() {
  const [open, setOpen] = React.useState(false)
  // Stays in the page once it has been open, so it can animate on its way out.
  const [used, setUsed] = React.useState(false)
  const apple = React.useSyncExternalStore(never, onApple, () => false)
  if (open && !used) setUsed(true)

  React.useEffect(() => {
    // Not part of the page itself, but there before you need it.
    const timer = setTimeout(() => void load(), 1500)
    function onKeyDown(event: KeyboardEvent) {
      // The docs of Command have an example that listens to the same keys.
      if (event.defaultPrevented) return
      const shortcut = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)
      const target = event.target as HTMLElement
      const typing = target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName)
      const slash = event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey
      if (!shortcut && !slash) return
      event.preventDefault()
      setOpen((open) => (shortcut ? !open : true))
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  const press = { onClick: () => setOpen(true), onPointerEnter: () => void load() }
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        aria-keyshortcuts="Control+K Meta+K /"
        className="w-52 justify-start px-3 text-muted-foreground max-lg:hidden"
        {...press}
      >
        <SearchIcon />
        Search
        <KbdGroup className="ml-auto" aria-hidden>
          <Kbd>{apple ? "⌘" : "Ctrl"}</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <Button
        size="icon-sm"
        variant="outline"
        aria-label="Search"
        aria-keyshortcuts="Control+K Meta+K /"
        className="lg:hidden"
        {...press}
      >
        <SearchIcon />
      </Button>
      {used && <SearchDialog open={open} onOpenChange={setOpen} />}
    </>
  )
}

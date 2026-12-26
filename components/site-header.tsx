"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, MoonIcon, PaletteIcon, SunIcon } from "lucide-react"
import { cn } from "cn"

import { REPO } from "@/lib/site"
import { Button } from "@/registry/squish/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"

import { SiteSearch } from "./site-search"
import { PRESETS, useColours, useDark } from "./theme"

const LINKS = [
  { href: "/docs", text: "Docs" },
  { href: "/docs/components", text: "Components" },
  { href: "/examples", text: "Examples" },
  { href: `https://github.com/${REPO}`, text: "GitHub" },
]

export function SiteHeader() {
  const path = usePathname()
  // The longest one that fits, as /docs/components also starts with /docs.
  const current = LINKS.findLast(({ href }) => path.startsWith(href))?.href

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-1 px-4 sm:px-8">
        <Link
          href="/"
          className="mr-2 flex items-center gap-2.5 rounded-(--radius) text-lg font-black focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ring sm:mr-5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" className="size-8" />
          <span className="whitespace-nowrap max-[22rem]:sr-only">Squish UI</span>
        </Link>
        <nav aria-label="Main" className="flex items-center font-bold max-sm:hidden">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current === link.href ? "true" : undefined}
              className={cn(
                "rounded-(--radius) px-3 py-2 text-muted-foreground hover:text-foreground focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                current === link.href && "text-foreground"
              )}
            >
              {link.text}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 pb-(--depth) sm:gap-2.5">
          <SiteSearch />
          <ColourMenu />
          <DarkButton />
          <PhoneMenu />
        </div>
      </div>
    </header>
  )
}

/** The same links, on a screen without room for them in a row. */
function PhoneMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button size="icon-sm" variant="outline" aria-label="Menu" className="sm:hidden" />
        }
      >
        <MenuIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        {LINKS.map((link) => (
          <DropdownMenuItem key={link.href} render={<Link href={link.href} />}>
            {link.text}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const AUTOMATIC = "automatic"

function PresetItems() {
  return PRESETS.map((preset) => (
    <DropdownMenuRadioItem key={preset.seed} value={preset.seed}>
      {preset.name}
      <span
        aria-hidden
        className="ml-auto size-5 rounded-full"
        style={{ background: preset.seed }}
      />
    </DropdownMenuRadioItem>
  ))
}

export function ColourMenu() {
  const { seed, secondary, change } = useColours()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button size="icon-sm" variant="outline" aria-label="Theme colour" />}
      >
        <PaletteIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={seed} onValueChange={(next) => change({ seed: next })}>
          <DropdownMenuLabel>Main colour</DropdownMenuLabel>
          <PresetItems />
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={secondary ?? AUTOMATIC}
          onValueChange={(next) => change({ secondary: next === AUTOMATIC ? null : next })}
        >
          <DropdownMenuLabel>Secondary colour</DropdownMenuLabel>
          <DropdownMenuRadioItem value={AUTOMATIC}>Automatic</DropdownMenuRadioItem>
          <PresetItems />
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DarkButton() {
  const [dark, setDark] = useDark()

  return (
    <Button
      size="icon-sm"
      variant="outline"
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={() => setDark(!dark)}
    >
      {dark ? <MoonIcon /> : <SunIcon />}
    </Button>
  )
}

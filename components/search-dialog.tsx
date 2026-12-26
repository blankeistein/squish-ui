"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { AppWindowIcon, BookOpenIcon, ToyBrickIcon } from "lucide-react"

import { SEARCH, SEARCH_KINDS, searchScore } from "@/lib/search"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/squish/ui/command"

const ICONS = { Pages: BookOpenIcon, Examples: AppWindowIcon, Components: ToyBrickIcon }
const ENTRIES = new Map(SEARCH.map((entry) => [entry.href, entry]))

const score = (href: string, typed: string) => searchScore(ENTRIES.get(href)!, typed)

export default function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search"
      description="Search the components, docs and examples"
      // Leaves room for the keyboard of a phone.
      className="max-sm:top-4"
    >
      {/* Ctrl+K closes it again, instead of going up like in Vim. */}
      <Command label="Search" filter={score} vimBindings={false}>
        <CommandInput placeholder="Search components and docs" enterKeyHint="go" />
        <CommandList className="max-sm:max-h-[42dvh]">
          <CommandEmpty>Nothing found. Try another word.</CommandEmpty>
          {SEARCH_KINDS.map((kind) => {
            const Icon = ICONS[kind]
            return (
              <CommandGroup key={kind} heading={kind}>
                {SEARCH.filter((entry) => entry.kind === kind).map((entry) => (
                  <CommandItem
                    key={entry.href}
                    value={entry.href}
                    onSelect={() => {
                      onOpenChange(false)
                      router.push(entry.href)
                    }}
                  >
                    <Icon className="text-primary group-data-[selected=true]/command-item:text-current" />
                    <span className="grid min-w-0">
                      <span className="font-bold">{entry.title}</span>
                      <span className="truncate text-sm text-muted-foreground">{entry.summary}</span>
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )
          })}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

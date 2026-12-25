"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon } from "lucide-react"
import { cn } from "cn"

import { COMPONENTS, GROUPS } from "@/lib/components"
import { Button } from "@/registry/squish/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/squish/ui/dialog"

const SECTIONS = [
  {
    title: "Start here",
    links: [
      { href: "/docs", title: "Installation" },
      { href: "/docs/theming", title: "Theming" },
      { href: "/docs/components", title: "All components" },
    ],
  },
  ...GROUPS.map((group) => ({
    title: group as string,
    links: COMPONENTS.filter((c) => c.group === group).map((c) => ({
      href: `/docs/components/${c.name}`,
      title: c.title as string,
    })),
  })),
]

export function DocsNav({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname()

  return (
    <nav aria-label="Docs" className="grid gap-6">
      {SECTIONS.map((section) => (
        <div key={section.title}>
          <h2 className="px-3 pb-1 text-sm font-extrabold">{section.title}</h2>
          <ul>
            {section.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  aria-current={path === link.href ? "page" : undefined}
                  className={cn(
                    "block rounded-[calc(var(--radius)*0.65)] px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                    path === link.href &&
                      "bg-secondary font-bold text-secondary-foreground hover:bg-secondary"
                  )}
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

/** The same links in a dialog, for screens without room for a sidebar. */
export function DocsNavButton() {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" variant="outline" />}>
        <MenuIcon /> Browse docs
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Docs</DialogTitle>
        </DialogHeader>
        <DocsNav onNavigate={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}

import { ArrowLeftIcon } from "lucide-react"

import { buttonVariants } from "@/registry/squish/ui/button"

import { ColourMenu, DarkButton } from "./site-header"

/** The way back to the site, and its colours, inside an example that fills the screen. */
export function ExampleFooter() {
  return (
    <div className="flex items-center gap-2 pt-1 pb-(--depth)">
      <a
        href="/examples"
        // Also leaves the small preview on the examples page.
        target="_top"
        className={buttonVariants({
          variant: "outline",
          size: "sm",
          className: "me-auto px-3.5",
        })}
      >
        <ArrowLeftIcon className="rtl:rotate-180" />
        Squish UI
      </a>
      <ColourMenu />
      <DarkButton />
    </div>
  )
}

import { MaximizeIcon } from "lucide-react"

import type { Example } from "@/lib/docs"
import { EXAMPLES, SNIPPET_CODE } from "@/lib/generated/code"

import { buttonVariants } from "@/registry/squish/ui/button"

import { CodePanel } from "./code-panel"

export const FRAME = "overflow-clip rounded-(--radius) border-2 border-border"

/** A running example with the code that made it. */
export async function Preview({ file, title, full }: Example) {
  const example = EXAMPLES[file]
  if (full)
    return (
      <div className={FRAME}>
        <Screen src={`/view/${file}`} title={title} />
        <CodePanel code={example.code} html={example.html} className="border-t-2 border-border" />
      </div>
    )

  const { default: Demo } = await example.load()

  return (
    <div className={FRAME}>
      <div data-preview={file} className="flex min-h-56 items-center justify-center px-5 py-10 sm:px-10">
        <Demo />
      </div>
      <CodePanel code={example.code} html={example.html} className="border-t-2 border-border" />
    </div>
  )
}

/**
 * A page that needs a whole screen. With enough room it shows a screen of
 * 60rem scaled to fit, and on a phone it is simply as wide as the page.
 */
export function Screen({ src, title }: { src: string; title: string }) {
  return (
    <div className="@container relative">
      <div className="h-140 overflow-hidden @xl:h-auto @xl:aspect-[4/3]">
        <iframe
          src={src}
          title={`${title} example`}
          loading="lazy"
          className="block size-full origin-top-left @xl:h-180 @xl:w-240 @xl:[scale:tan(atan2(100cqw,60rem))]"
        />
      </div>
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        className={buttonVariants({
          variant: "outline",
          size: "sm",
          className: "absolute right-4 bottom-5",
        })}
      >
        <MaximizeIcon />
        Full screen
      </a>
    </div>
  )
}

export function Snippet({ name }: { name: string }) {
  const { code, html } = SNIPPET_CODE[name]
  return (
    <div className={FRAME}>
      <CodePanel code={code} html={html} />
    </div>
  )
}

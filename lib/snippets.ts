import { DOCS } from "./docs"

/** Code shown in the docs that is not a running example. Highlighted by `npm run docs:build`. */
export const SNIPPETS: Record<string, { lang: "tsx" | "css"; code: string }> = {
  use: {
    lang: "tsx",
    code: `import { Button } from "@/components/ui/button"

export default function Page() {
  return <Button>Get started</Button>
}`,
  },
  font: {
    lang: "tsx",
    code: `import { M_PLUS_Rounded_1c } from "next/font/google"

const rounded = M_PLUS_Rounded_1c({
  variable: "--font-sans",
  weight: ["500", "700", "800", "900"],
  subsets: ["latin"],
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={rounded.variable}>
      <body>{children}</body>
    </html>
  )
}`,
  },
  providers: {
    lang: "tsx",
    code: `import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>
          <Toaster>{children}</Toaster>
        </TooltipProvider>
      </body>
    </html>
  )
}`,
  },
  press: {
    lang: "tsx",
    code: `<button className="squish rounded-(--radius) bg-primary px-6 py-3 text-primary-foreground [--edge:var(--primary-edge)]">
  Press
</button>`,
  },
  shape: {
    lang: "css",
    code: `:root {
  --radius: 18px;
  --depth: 5px;
}`,
  },
  edges: {
    lang: "css",
    code: `:root {
  --primary: #ffb01f;
  --primary-foreground: #ffffff;
  --primary-edge: #c88703;
}`,
  },
  ...Object.fromEntries(
    Object.entries(DOCS).flatMap(([name, doc]) =>
      doc.setup ? [[`setup-${name}`, { lang: "tsx" as const, code: doc.setup.code }]] : []
    )
  ),
}

/** Paths as they are in a project that installed the component. */
export function publicCode(source: string) {
  return source.replaceAll("@/registry/squish/ui/", "@/components/ui/").trimEnd()
}

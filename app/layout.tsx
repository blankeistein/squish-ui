import type { Metadata } from "next"
import "@fontsource/m-plus-rounded-1c/latin-500.css"
import "@fontsource/m-plus-rounded-1c/latin-700.css"
import "@fontsource/m-plus-rounded-1c/latin-800.css"
import "@fontsource/m-plus-rounded-1c/latin-900.css"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { ThemeScript } from "@/components/theme"
import { SITE_URL } from "@/lib/site"
import { Toaster } from "@/registry/squish/ui/toast"
import { TooltipProvider } from "@/registry/squish/ui/tooltip"

const title = "Squish UI"
const description =
  "Open source shadcn/ui components with real depth: every control drops when pressed and springs back. Recolour everything from one seed colour."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${title}` },
  description,
  openGraph: { siteName: title, type: "website" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script below may add the dark class before React takes over.
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <TooltipProvider>
          <Toaster>
            <SiteHeader />
            {children}
          </Toaster>
        </TooltipProvider>
      </body>
    </html>
  )
}

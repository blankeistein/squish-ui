import type { Metadata } from "next"
import "@fontsource/m-plus-rounded-1c/latin-500.css"
import "@fontsource/m-plus-rounded-1c/latin-700.css"
import "@fontsource/m-plus-rounded-1c/latin-800.css"
import "@fontsource/m-plus-rounded-1c/latin-900.css"
import "./globals.css"
import { SITE_URL } from "@/lib/site"

const title = "Squish UI"
const description =
  "Open source shadcn/ui components with real depth: every control drops when pressed and springs back. Recolour everything from one seed colour."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: title, type: "website" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  )
}

import type { Metadata } from "next"
import "@fontsource/m-plus-rounded-1c/latin-500.css"
import "@fontsource/m-plus-rounded-1c/latin-700.css"
import "@fontsource/m-plus-rounded-1c/latin-800.css"
import "@fontsource/m-plus-rounded-1c/latin-900.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "Squish UI",
  description:
    "Open source shadcn/ui components with real depth: every control drops when pressed and springs back. Recolour everything from one seed colour.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  )
}

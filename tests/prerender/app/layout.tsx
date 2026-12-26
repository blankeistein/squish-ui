import { Toaster } from "@/registry/squish/ui/toast"
import { TooltipProvider } from "@/registry/squish/ui/tooltip"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>
          <Toaster>{children}</Toaster>
        </TooltipProvider>
      </body>
    </html>
  )
}

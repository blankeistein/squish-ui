import { DocsNav, DocsNavButton } from "@/components/docs/nav"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-7xl gap-12 px-4 sm:px-8">
      <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-56 shrink-0 overflow-y-auto py-10 pr-2 lg:block">
        <DocsNav />
      </aside>
      <div className="min-w-0 flex-1 py-8 pb-24 lg:py-10 lg:pb-24">
        <div className="mb-8 lg:hidden">
          <DocsNavButton />
        </div>
        {children}
      </div>
    </div>
  )
}

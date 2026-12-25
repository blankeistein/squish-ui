import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/squish/ui/resizable"

const panel = "flex h-full items-center justify-center p-4 text-lg font-extrabold"

export default function Example() {
  return (
    <div className="h-72 w-full max-w-lg overflow-hidden rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card">
      <ResizablePanelGroup>
        <ResizablePanel defaultSize="40" minSize="20">
          <div className={panel}>Recipe</div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize recipe" />
        <ResizablePanel minSize="25">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="60" minSize="25">
              <div className={panel}>Photo</div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize photo" />
            <ResizablePanel minSize="25">
              <div className={panel}>Notes</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

"use client"

import { installWith, type Manager } from "@/lib/commands"
import { createStore } from "@/lib/store"
import { Tabs, TabsList, TabsTrigger } from "@/registry/squish/ui/tabs"

import { CopyCode } from "./code-panel"

const { useStore: useManager } = createStore<Manager>("squish-manager", "npm")

/** The command that adds these registry items, for the package manager someone picked. */
export function Install({ items }: { items: string[] }) {
  const [manager, setManager] = useManager()
  const command = installWith[manager](...items)

  return (
    <div className="overflow-clip rounded-(--radius) border-2 border-border bg-card">
      <Tabs
        value={manager}
        onValueChange={(value) => setManager(value as Manager)}
        className="border-b-2 border-border px-2"
      >
        <TabsList variant="line" aria-label="Package manager" className="gap-0">
          {(Object.keys(installWith) as Manager[]).map((name) => (
            <TabsTrigger key={name} value={name} className="px-3.5">
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="flex items-start gap-4 p-5">
        <code className="min-w-0 flex-1 font-mono text-sm leading-relaxed font-normal break-words">
          {command}
        </code>
        <CopyCode code={command} className="-mt-0.5" />
      </div>
    </div>
  )
}

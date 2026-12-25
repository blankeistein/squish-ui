import { Switch } from "@/registry/squish/ui/switch"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch size="sm" defaultChecked aria-label="Small" />
      <Switch defaultChecked aria-label="Default" />
      <Switch disabled defaultChecked aria-label="Disabled" />
    </div>
  )
}

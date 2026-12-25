import { ToggleGroup, ToggleGroupItem } from "@/registry/squish/ui/toggle-group"

export default function Example() {
  return (
    <ToggleGroup
      multiple
      variant="outline"
      defaultValue={["mon", "wed"]}
      aria-label="Training days"
      className="flex-wrap justify-center gap-y-4!"
    >
      <ToggleGroupItem value="mon">Mon</ToggleGroupItem>
      <ToggleGroupItem value="tue">Tue</ToggleGroupItem>
      <ToggleGroupItem value="wed">Wed</ToggleGroupItem>
      <ToggleGroupItem value="thu">Thu</ToggleGroupItem>
      <ToggleGroupItem value="fri">Fri</ToggleGroupItem>
    </ToggleGroup>
  )
}

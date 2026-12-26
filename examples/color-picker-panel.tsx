import { Card, CardContent } from "@/registry/squish/ui/card"
import { ColorPickerPanel } from "@/registry/squish/ui/color-picker"

export default function Example() {
  return (
    <Card className="w-full max-w-80">
      <CardContent>
        <ColorPickerPanel defaultValue="#8b4dff" />
      </CardContent>
    </Card>
  )
}

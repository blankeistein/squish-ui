import { Typography } from "@/registry/squish/ui/typography"

export default function Example() {
  return (
    <Typography variant="ol" className="max-w-sm">
      <li>
        Open <Typography variant="code">globals.css</Typography>
      </li>
      <li>
        Change <Typography variant="code">--primary</Typography> to your colour
      </li>
      <li>Save, and look at the page</li>
    </Typography>
  )
}

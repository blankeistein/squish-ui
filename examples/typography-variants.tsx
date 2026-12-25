import { Typography } from "@/registry/squish/ui/typography"

const variants = ["h1", "h2", "h3", "h4", "lead", "large", "p", "small", "muted"] as const

export default function Example() {
  return (
    <div className="grid w-full gap-5">
      {variants.map((variant) => (
        <div key={variant} className="grid items-baseline gap-x-6 sm:grid-cols-[5rem_1fr]">
          <code className="text-sm text-muted-foreground">{variant}</code>
          <Typography variant={variant} render={<p />}>
            Bread, butter and jam
          </Typography>
        </div>
      ))}
    </div>
  )
}

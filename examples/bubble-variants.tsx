import { Bubble, BubbleContent } from "@/registry/squish/ui/bubble"

const variants = ["default", "tinted", "secondary", "muted", "outline", "destructive", "ghost"] as const

export default function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {variants.map((variant) => (
        <Bubble key={variant} variant={variant}>
          <BubbleContent className="capitalize">{variant}</BubbleContent>
        </Bubble>
      ))}
    </div>
  )
}

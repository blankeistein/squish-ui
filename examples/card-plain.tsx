import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Sunday market</CardTitle>
        <CardDescription>Opens at 8, bring your own bag</CardDescription>
      </CardHeader>
    </Card>
  )
}

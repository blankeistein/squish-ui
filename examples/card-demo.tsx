import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Pottery class</CardTitle>
        <CardDescription>Saturday, 14:00 to 16:00</CardDescription>
        <CardAction>
          <Badge variant="success">3 spots</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        Make two bowls and glaze them. We fire them for you, ready in a week.
      </CardContent>
      <CardFooter className="pb-1">
        <Button className="flex-1">Book for $35</Button>
      </CardFooter>
    </Card>
  )
}

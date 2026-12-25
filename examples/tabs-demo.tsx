import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/squish/ui/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="week">
      <TabsList>
        <TabsTrigger value="day">Day</TabsTrigger>
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
      <TabsContent value="day">4 tasks today</TabsContent>
      <TabsContent value="week">19 tasks this week</TabsContent>
      <TabsContent value="month">62 tasks this month</TabsContent>
    </Tabs>
  )
}

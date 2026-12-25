import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/squish/ui/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="all">
      <TabsList variant="line">
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="open">Open</TabsTrigger>
        <TabsTrigger value="done">Done</TabsTrigger>
      </TabsList>
      <TabsContent value="all">12 orders</TabsContent>
      <TabsContent value="open">3 open orders</TabsContent>
      <TabsContent value="done">9 finished orders</TabsContent>
    </Tabs>
  )
}

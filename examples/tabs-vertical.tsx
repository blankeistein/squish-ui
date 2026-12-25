import { BellIcon, UserIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/squish/ui/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="profile" orientation="vertical">
      <TabsList>
        <TabsTrigger value="profile">
          <UserIcon /> Profile
        </TabsTrigger>
        <TabsTrigger value="alerts">
          <BellIcon /> Alerts
        </TabsTrigger>
      </TabsList>
      <TabsContent value="profile">Your name and photo</TabsContent>
      <TabsContent value="alerts">What we remind you about</TabsContent>
    </Tabs>
  )
}

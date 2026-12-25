import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/squish/ui/accordion"

export default function Example() {
  return (
    <Accordion multiple defaultValue={["morning", "evening"]} className="max-w-lg">
      <AccordionItem value="morning">
        <AccordionTrigger>Morning</AccordionTrigger>
        <AccordionContent>Stretch, then water the plants.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="evening">
        <AccordionTrigger>Evening</AccordionTrigger>
        <AccordionContent>Read ten pages.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="weekend" disabled>
        <AccordionTrigger>Weekend, coming soon</AccordionTrigger>
        <AccordionContent>Nothing here yet.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

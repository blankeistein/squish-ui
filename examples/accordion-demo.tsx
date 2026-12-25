import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/squish/ui/accordion"

export default function Example() {
  return (
    <Accordion defaultValue={["shipping"]} className="max-w-lg">
      <AccordionItem value="shipping">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Two to four working days. You get a tracking link by email.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return something?</AccordionTrigger>
        <AccordionContent>
          Yes, within 30 days. Print the label from your order page.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="gift">
        <AccordionTrigger>Do you wrap gifts?</AccordionTrigger>
        <AccordionContent>
          We do, for $3. Choose the paper at checkout.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

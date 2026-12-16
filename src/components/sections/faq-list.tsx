import { Inline } from "@/components/content/markdown";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-line">
      {items.map((f, i) => (
        <AccordionItem key={i} value={`f${i}`}>
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent><Inline text={f.a} /></AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

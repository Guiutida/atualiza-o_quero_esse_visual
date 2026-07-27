/** FAQ: perguntas frequentes em accordion. */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, Section, SectionHeading } from "@/components/ui-kit/section";
import { faq } from "@/data/content";

export function Faq() {
  return (
    <Section id="faq">
      <SectionHeading
        label="Dúvidas"
        title="Perguntas frequentes"
        description="Se a sua dúvida não estiver aqui, é só chamar no WhatsApp — respondemos rápido."
      />

      <Reveal className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="w-full space-y-3">
          {faq.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`item-${index}`}
              className="rounded-2xl border border-border bg-card px-5 shadow-soft transition-colors duration-300 last:border-b hover:border-brand/30"
            >
              <AccordionTrigger className="py-5 text-left text-base font-medium hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}

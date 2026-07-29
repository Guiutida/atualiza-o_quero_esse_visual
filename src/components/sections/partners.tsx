/** Parcerias de sucesso: depoimentos de clientes reais. */
import { Quote } from "lucide-react";

import { Section, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui-kit/section";
import { partners } from "@/data/content";

export function Partners() {
  return (
    <Section id="parceiros" className="border-y border-border bg-surface">
      <SectionHeading
        label="Parcerias de sucesso"
        title="O que nossos clientes dizem"
        description="Nossa seção de depoimentos compartilha feedbacks positivos de nossos clientes e como nossos serviços os ajudaram a alcançar seus objetivos."
      />

      <StaggerGroup className="mt-14 grid gap-4 lg:grid-cols-3">
        {partners.map((item) => (
          <StaggerItem key={item.company}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift">
              <Quote className="size-6 text-brand" />
              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-sm font-semibold text-brand">
                  {item.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold tracking-tight">{item.company}</span>
                  <span className="block text-xs text-muted-foreground">{item.project}</span>
                </span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

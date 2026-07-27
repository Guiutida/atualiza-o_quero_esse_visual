/** Serviços: cards com ícone, descrição, hover e botão "Saiba mais". */
import { ArrowUpRight } from "lucide-react";

import { Section, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui-kit/section";
import { whatsappLink } from "@/config/site";
import { services } from "@/data/content";

export function Services() {
  return (
    <Section id="servicos">
      <SectionHeading
        label="Serviços"
        title="O que podemos construir para você"
        description="Da landing page de campanha ao sistema sob medida, entregamos soluções completas e prontas para escalar."
      />

      <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <StaggerItem key={service.title} className="h-full">
            <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-lift">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-brand-foreground">
                <service.icon className="size-5.5" />
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.text}
              </p>
              <a
                href={whatsappLink(`Olá! Quero saber mais sobre ${service.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand"
              >
                Saiba mais
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

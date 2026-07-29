/** CTA final: chamada forte com imagem ao lado. */
import { ArrowRight } from "lucide-react";

import ctaVisual from "@/assets/cta-visual.jpg";
import { ActionLink } from "@/components/ui-kit/action-button";
import { Reveal, Section } from "@/components/ui-kit/section";
import { whatsappLink } from "@/config/site";

export function FinalCta() {
  return (
    <Section className="pt-0">
      <Reveal>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift">
          <div className="grid items-center gap-0 lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-14">
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Pronto para acelerar seu negócio com Sites & Automações?
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                Agende uma reunião rápida e veja como podemos criar seu site, integrar seus sistemas e automatizar seu atendimento com Inteligência Artificial.
              </p>
              <ActionLink
                href={site.calendly}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="mt-8"
              >
                Solicitar agendamento
                <ArrowRight className="size-4" />
              </ActionLink>
            </div>
            <div className="relative h-56 lg:h-full lg:min-h-[22rem]">
              <img
                src={ctaVisual}
                alt="Composição gráfica abstrata em tons claros com destaque azul"
                width={1200}
                height={900}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

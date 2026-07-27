/** Planos: três cards de investimento com destaque no plano intermediário. */
import { Check } from "lucide-react";

import { ActionLink } from "@/components/ui-kit/action-button";
import { Section, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui-kit/section";
import { whatsappLink } from "@/config/site";
import { plans } from "@/data/content";
import { cn } from "@/lib/utils";

export function Plans() {
  return (
    <Section id="planos" className="border-y border-border bg-surface">
      <SectionHeading
        label="Planos"
        title="Investimento transparente"
        description="Escolha o formato ideal para o momento da sua empresa. Todos os valores incluem design exclusivo e publicação."
      />

      <StaggerGroup className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <StaggerItem key={plan.name} className="h-full">
            <article
              className={cn(
                "relative flex h-full flex-col rounded-3xl border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-8",
                plan.highlight
                  ? "border-brand/40 ring-1 ring-brand/20 lg:-mt-4 lg:mb-4"
                  : "border-border hover:border-brand/30",
              )}
            >
              {plan.highlight ? (
                <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-xs font-medium text-brand-foreground shadow-glow">
                  Mais escolhido
                </span>
              ) : null}

              <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                <plan.icon className="size-5" />
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{plan.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {plan.description}
              </p>
              <p className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">{plan.price}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <ActionLink
                href={whatsappLink(`Olá! Tenho interesse no plano ${plan.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                variant={plan.highlight ? "brand" : "outline"}
                className="mt-8 w-full"
              >
                Solicitar orçamento
              </ActionLink>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

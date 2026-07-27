/** Seção de credibilidade: diferenciais em grade de cards. */
import { Section, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui-kit/section";
import { credibility } from "@/data/content";

export function Credibility() {
  return (
    <Section id="diferenciais" className="border-y border-border bg-surface">
      <SectionHeading
        label="Por que nos escolher"
        title="Tudo o que um site profissional precisa ter"
        description="Cuidamos de cada detalhe técnico e estratégico para que o seu site trabalhe pela sua empresa todos os dias."
      />

      <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {credibility.map((item) => (
          <StaggerItem key={item.title}>
            <article className="group h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-brand-foreground">
                <item.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

/** Tecnologias: grade de stack com ícones. */
import { Section, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui-kit/section";
import { technologies } from "@/data/content";

export function Technologies() {
  return (
    <Section id="tecnologias">
      <SectionHeading
        label="Stack"
        title="Tecnologias modernas, código que dura"
        description="Trabalhamos com ferramentas consolidadas no mercado para garantir performance, segurança e manutenção fácil."
      />

      <StaggerGroup className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {technologies.map((tech) => (
          <StaggerItem key={tech.name}>
            <div className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-3 py-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift">
              <tech.icon className="size-6 text-muted-foreground transition-colors duration-300 group-hover:text-brand" />
              <span className="text-xs font-medium tracking-tight sm:text-sm">{tech.name}</span>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

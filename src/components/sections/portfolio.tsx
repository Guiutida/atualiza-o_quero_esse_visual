/** Portfólio: grade premium de projetos com imagem, categoria e tecnologias. */
import { ArrowUpRight } from "lucide-react";

import { Section, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui-kit/section";
import { whatsappLink } from "@/config/site";
import { projects } from "@/data/content";

export function Portfolio() {
  return (
    <Section id="portfolio">
      <SectionHeading
        label="Portfólio"
        title="Projetos que já estão gerando clientes"
        description="Uma amostra de sites e sistemas desenvolvidos para diferentes segmentos."
      />

      <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem key={project.name} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-lift">
              <div className="overflow-hidden bg-surface">
                <img
                  src={project.image}
                  alt={`Prévia do site desenvolvido para ${project.name}`}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="text-xs font-medium tracking-wide text-brand uppercase">
                  {project.category}
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.name}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <a
                  href={
                    project.url ||
                    whatsappLink(`Olá! Vi o projeto ${project.name} e quero algo parecido.`)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand"
                >
                  Ver projeto
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

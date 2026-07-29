/** Portfólio: grade premium de cases com tag, benefício e link para a página do projeto. */
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { Section, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui-kit/section";
import { projects } from "@/data/content";

export function Portfolio() {
  return (
    <Section id="portfolio">
      <SectionHeading
        label="Portfólio"
        title="Tecnologia que gera resultados reais"
        description="Conheça algumas soluções digitais desenvolvidas para melhorar processos, fortalecer marcas e criar novas oportunidades de crescimento."
      />

      <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-brand/40 hover:shadow-glow">
              <div className="relative overflow-hidden bg-surface">
                <img
                  src={project.image}
                  alt={`Prévia do projeto desenvolvido para ${project.name}`}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/35" />

                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/85 px-3 py-1 text-xs font-medium tracking-wide text-foreground uppercase backdrop-blur">
                  <Sparkles className="size-3 text-brand" />
                  {project.category}
                </span>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-5 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0">
                  <Link
                    to="/projetos/$slug"
                    params={{ slug: project.slug }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground shadow-lift"
                  >
                    Ver projeto
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <p className="mt-4 rounded-xl border border-brand/20 bg-brand-soft px-4 py-3 text-sm font-medium text-brand">
                  {project.benefit}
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

                <Link
                  to="/projetos/$slug"
                  params={{ slug: project.slug }}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand"
                >
                  Ver o case completo
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

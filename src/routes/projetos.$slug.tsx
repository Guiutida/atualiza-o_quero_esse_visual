import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ActionLink } from "@/components/ui-kit/action-button";
import { Reveal, Section } from "@/components/ui-kit/section";
import { site, whatsappLink } from "@/config/site";
import { projects } from "@/data/content";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Projeto não encontrado" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.project.name} — Case de ${site.name}`;
    const description = loaderData.project.description;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectCase,
});

function ProjectNotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Section className="flex-1">
        <h1 className="text-3xl font-semibold tracking-tight">Projeto não encontrado</h1>
        <p className="mt-3 text-muted-foreground">
          O case que você procura não existe ou foi movido.
        </p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand">
          <ArrowLeft className="size-4" /> Voltar para a home
        </Link>
      </Section>
      <Footer />
    </div>
  );
}

function ProjectCase() {
  const { project } = Route.useLoaderData();

  const blocks = [
    { title: "O desafio", text: project.challenge },
    { title: "A solução", text: project.solution },
    { title: "O resultado", text: project.result },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Section>
          <Reveal>
            <Link
              to="/"
              hash="portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" /> Voltar ao portfólio
            </Link>

            <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-brand" />
              {project.category}
            </span>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.description}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface shadow-soft">
            <img
              src={project.image}
              alt={`Prévia do projeto desenvolvido para ${project.name}`}
              width={1200}
              height={900}
              className="aspect-16/10 w-full object-cover"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {blocks.map((block, index) => (
              <Reveal
                key={block.title}
                delay={0.05 * index}
                className="rounded-2xl border border-border bg-card p-7 shadow-soft"
              >
                <h2 className="text-lg font-semibold tracking-tight">{block.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{block.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-12">
            <h2 className="text-lg font-semibold tracking-tight">Tecnologias utilizadas</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {(project.tech as readonly string[]).map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-12 flex flex-wrap gap-3">
            <ActionLink
              href={whatsappLink(`Olá! Vi o case ${project.name} e quero algo parecido.`)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              <MessageCircle className="size-4" />
              Quero um projeto assim
            </ActionLink>
            {project.url ? (
              <ActionLink href={project.url} target="_blank" rel="noopener noreferrer" variant="outline" size="lg">
                Visitar o site
                <ArrowUpRight className="size-4" />
              </ActionLink>
            ) : null}
          </Reveal>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

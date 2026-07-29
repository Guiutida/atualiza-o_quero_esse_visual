/** Portfólio: carrossel premium de cases com tag, benefício e link para a página do projeto. */
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal, Section, SectionHeading } from "@/components/ui-kit/section";
import { projects } from "@/data/content";
import { cn } from "@/lib/utils";

export function Portfolio() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(total);
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const goTo = useCallback((index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    const next = ((index % total) + total) % total;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    setPage(next);
  }, []);

  useEffect(() => {
    if (paused || pages <= 1) return;
    const id = window.setInterval(() => goTo(page + 1), 5000);
    return () => window.clearInterval(id);
  }, [paused, page, pages, goTo]);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <Section id="portfolio">
      <SectionHeading
        label="Portfólio"
        title="Tecnologia que gera resultados reais"
        description="Conheça algumas soluções digitais desenvolvidas para melhorar processos, fortalecer marcas e criar novas oportunidades de crescimento."
      />

      <Reveal className="relative mt-14">
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Projetos realizados"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              goTo(page + 1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              goTo(page - 1);
            }
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <div
            ref={trackRef}
            onScroll={onScroll}
            aria-live="polite"
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((project) => (
              <article
                key={project.slug}
                className="group relative flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-brand/40 hover:shadow-glow md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              >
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

                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/85 px-3 py-1 text-[11px] font-medium tracking-wide text-foreground uppercase backdrop-blur">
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

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold tracking-tight">{project.name}</h3>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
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
                    Ver exemplo completo
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Projeto anterior"
          onClick={() => goTo(page - 1)}
          className="absolute top-1/2 -left-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lift transition-colors hover:border-brand/40 hover:text-brand md:flex lg:-left-5"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Próximo projeto"
          onClick={() => goTo(page + 1)}
          className="absolute top-1/2 -right-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lift transition-colors hover:border-brand/40 hover:text-brand md:flex lg:-right-5"
        >
          <ChevronRight className="size-5" />
        </button>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Ir para o slide ${index + 1}`}
              aria-current={index === page}
              onClick={() => goTo(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                index === page ? "w-6 bg-brand" : "w-2 bg-border hover:bg-muted-foreground/40",
              )}
            />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

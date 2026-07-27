/** Sobre: apresentação da empresa com foto e métricas. */
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import aboutImage from "@/assets/about-developer.jpg";
import { Reveal, Section, SectionLabel } from "@/components/ui-kit/section";
import { site } from "@/config/site";

const stats = [
  { value: "+80", label: "projetos entregues" },
  { value: "98", label: "nota média no Lighthouse" },
  { value: "7 dias", label: "prazo médio de landing page" },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -28, reduce ? 0 : 28]);

  return (
    <Section id="sobre">
      <div ref={ref} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionLabel>Sobre o estúdio</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
            Soluções digitais criadas com foco em resultado.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              O {site.name} nasceu da vontade de fazer diferente: nada de templates genéricos ou
              sites bonitos que não vendem. Cada projeto começa com o entendimento do seu negócio e
              termina com uma página que gera contatos reais.
            </p>
            <p>
              Unimos design sofisticado, engenharia de performance e estratégia de conversão. Do
              primeiro rascunho ao suporte pós-publicação, você fala direto com quem desenvolve.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-card p-4">
                <dt className="text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.div style={{ y }} className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-brand/8 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-lift">
              <img
                src={aboutImage}
                alt="Desenvolvedor trabalhando em um escritório minimalista"
                width={1200}
                height={1400}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </Section>
  );
}

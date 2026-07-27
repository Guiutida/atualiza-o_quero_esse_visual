/** Processo: timeline animada com as sete etapas do projeto. */
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { Reveal, Section, SectionHeading } from "@/components/ui-kit/section";
import { processSteps } from "@/data/content";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <Section id="processo" className="border-y border-border bg-surface">
      <SectionHeading
        label="Processo"
        title="Um método claro do briefing ao suporte"
        description="Você acompanha cada etapa e sabe exatamente o que acontece — sem surpresas e sem prazos vagos."
      />

      <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
        {/* Trilho da timeline */}
        <div className="absolute top-0 bottom-0 left-[19px] w-px bg-border sm:left-[23px]" />
        <motion.div
          style={{ scaleY: reduce ? 1 : progress }}
          className="absolute top-0 bottom-0 left-[19px] w-px origin-top bg-brand sm:left-[23px]"
        />

        <ol className="space-y-8">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.05} className="flex gap-5 sm:gap-7">
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card text-sm font-semibold shadow-soft sm:size-12">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift sm:p-6">
                  <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

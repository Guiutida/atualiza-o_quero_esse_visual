/** Hero: primeira seção com título, CTAs e indicadores. */
import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";

import { ActionLink } from "@/components/ui-kit/action-button";
import { site, whatsappLink } from "@/config/site";
import { heroBadges } from "@/data/content";

export function Hero() {
  return (
    <div id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-soft"
          >
            <span className="size-1.5 rounded-full bg-brand" />
            {site.name} · Desenvolvimento web sob medida
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            Sites que fazem sua empresa{" "}
            <span className="text-brand">vender mais.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Desenvolvemos sites rápidos, modernos e preparados para transformar visitantes em
            clientes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <ActionLink
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="w-full sm:w-auto"
            >
              Solicitar orçamento
              <ArrowRight className="size-4" />
            </ActionLink>
            <ActionLink
              href="#portfolio"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              Ver projetos
            </ActionLink>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {heroBadges.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm"
              >
                <Check className="size-4 text-brand" />
                {badge}
              </li>
            ))}
          </motion.ul>
        </div>

      </div>
    </div>
  );
}

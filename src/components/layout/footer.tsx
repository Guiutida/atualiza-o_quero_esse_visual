/** Rodapé com logo, menu, redes sociais, cidade e direitos autorais. */
import { Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";

import logo from "@/assets/tecmash-logo.png.asset.json";
import { site, whatsappLink } from "@/config/site";

const menu = [
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Planos", href: "#planos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

const socials = [
  { label: "WhatsApp", href: whatsappLink(), icon: MessageCircle },
  { label: "Instagram", href: site.social.instagram, icon: Instagram },
  { label: "GitHub", href: site.social.github, icon: Github },
  { label: "LinkedIn", href: site.social.linkedin, icon: Linkedin },
  { label: "E-mail", href: `mailto:${site.email}`, icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src={logo.url}
                alt={`Logo ${site.name}`}
                width={36}
                height={36}
                className="size-9 object-contain"
              />
              <span className="text-base font-semibold tracking-tight">{site.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.description}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{site.city}</p>
          </div>

          <nav aria-label="Rodapé">
            <h3 className="text-sm font-semibold">Navegação</h3>
            <ul className="mt-4 space-y-2.5">
              {menu.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold">Redes</h3>
            <ul className="mt-4 space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <s.icon className="size-4 transition-colors group-hover:text-brand" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Todos os direitos reservados.
          </p>
          <p>Feito com atenção aos detalhes em {site.city}.</p>
        </div>
      </div>
    </footer>
  );
}

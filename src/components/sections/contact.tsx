/**
 * Contato: formulário validado + canais diretos.
 * O envio abre o WhatsApp com a mensagem formatada — pronto para trocar
 * por uma integração de e-mail/CRM no futuro (ver handleSubmit).
 */
import { Github, Instagram, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { ActionButton } from "@/components/ui-kit/action-button";
import { Reveal, Section, SectionLabel } from "@/components/ui-kit/section";
import { site, whatsappLink } from "@/config/site";

const contactSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100, "Nome muito longo"),
  empresa: z.string().trim().max(100, "Nome da empresa muito longo").optional().or(z.literal("")),
  whatsapp: z
    .string()
    .trim()
    .min(10, "Informe um WhatsApp válido")
    .max(20, "WhatsApp muito longo"),
  email: z.string().trim().email("Informe um e-mail válido").max(255, "E-mail muito longo"),
  mensagem: z
    .string()
    .trim()
    .min(10, "Conte um pouco mais sobre o projeto")
    .max(1000, "Mensagem muito longa"),
});

type Errors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

const channels = [
  { label: "WhatsApp", value: site.whatsappLabel, href: whatsappLink(), icon: MessageCircle },
  { label: "E-mail", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "Instagram", value: "@tecmash", href: site.social.instagram, icon: Instagram },
  { label: "GitHub", value: "/rodrigomj87", href: site.social.github, icon: Github },
  { label: "LinkedIn", value: "rodrigomj87", href: site.social.linkedin, icon: Linkedin },
];

const fields = [
  { name: "nome", label: "Nome", type: "text", placeholder: "Seu nome completo" },
  { name: "empresa", label: "Empresa", type: "text", placeholder: "Nome da sua empresa" },
  { name: "whatsapp", label: "WhatsApp", type: "tel", placeholder: "(11) 99999-9999" },
  { name: "email", label: "Email", type: "email", placeholder: "voce@empresa.com.br" },
] as const;

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = contactSchema.safeParse(data);

    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        next[issue.path[0] as keyof Errors] = issue.message;
      }
      setErrors(next);
      setSent(false);
      return;
    }

    setErrors({});
    const { nome, empresa, whatsapp, email, mensagem } = result.data;
    // Ponto de integração: troque por uma chamada de API/CRM se preferir.
    const message = `Olá! Meu nome é ${nome}${empresa ? ` (${empresa})` : ""}.
WhatsApp: ${whatsapp}
E-mail: ${email}

${mensagem}`;
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <Section id="contato" className="border-t border-border bg-surface">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal>
          <SectionLabel>Contato</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Conte sobre o seu projeto
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Preencha o formulário e retornamos em até 1 dia útil com os próximos passos.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm transition-all duration-200 outline-none placeholder:text-muted-foreground/70 focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                  {errors[field.name] ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors[field.name]}</p>
                  ) : null}
                </div>
              ))}
            </div>

            <div>
              <label htmlFor="mensagem" className="mb-1.5 block text-sm font-medium">
                Mensagem
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows={5}
                placeholder="Qual é o objetivo do seu site?"
                className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm transition-all duration-200 outline-none placeholder:text-muted-foreground/70 focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              {errors.mensagem ? (
                <p className="mt-1.5 text-xs text-destructive">{errors.mensagem}</p>
              ) : null}
            </div>

            <ActionButton type="submit" size="lg" className="w-full sm:w-auto">
              Enviar
              <Send className="size-4" />
            </ActionButton>

            {sent ? (
              <p className="text-sm text-brand">
                Mensagem preparada! Finalize o envio na janela do WhatsApp que abrimos.
              </p>
            ) : null}
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight">Fale direto conosco</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Prefere conversar agora? Escolha o canal de sua preferência.
            </p>
            <ul className="mt-6 space-y-2">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-border hover:bg-surface"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-brand-foreground">
                      <channel.icon className="size-4.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{channel.label}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-xs text-muted-foreground">
              {site.city}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/**
 * Configuração central da marca.
 * Altere aqui o nome, contatos e redes sociais — todo o site usa estes valores.
 */
export const site = {
  name: "TecMash",
  legalName: "TecMash Desenvolvimento Web",
  tagline: "Sites, Automações e IA que transformam seu negócio.",
  description:
    "Desenvolvemos sites de alta performance, automações inteligentes de processos e agentes de IA para escalar sua operação.",
  city: "São Paulo, SP — Brasil",
  email: "contato@tecmash.com.br",
  /** Número no formato internacional, apenas dígitos (usado no link do WhatsApp) */
  whatsappNumber: "5513982175907",
  whatsappLabel: "(13) 98217-5907",
  calendly: "https://calendly.com/rodrigomj87/30min",
  social: {
    instagram: "https://instagram.com/",
    github: "https://github.com/rodrigomj87",
    linkedin: "https://www.linkedin.com/in/rodrigomj87",
  },
} as const;

/** Monta o link do WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message = "Olá! Gostaria de solicitar um orçamento de site.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

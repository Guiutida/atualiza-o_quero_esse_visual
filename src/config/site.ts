/**
 * Configuração central da marca.
 * Altere aqui o nome, contatos e redes sociais — todo o site usa estes valores.
 */
export const site = {
  name: "JG Studio",
  legalName: "JG Studio Desenvolvimento Web",
  tagline: "Sites que fazem sua empresa vender mais.",
  description:
    "Desenvolvemos sites rápidos, modernos e preparados para transformar visitantes em clientes.",
  city: "São Paulo, SP — Brasil",
  email: "contato@jgstudio.com.br",
  /** Número no formato internacional, apenas dígitos (usado no link do WhatsApp) */
  whatsappNumber: "5511999999999",
  whatsappLabel: "(11) 99999-9999",
  social: {
    instagram: "https://instagram.com/",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },
} as const;

/** Monta o link do WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message = "Olá! Gostaria de solicitar um orçamento de site.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

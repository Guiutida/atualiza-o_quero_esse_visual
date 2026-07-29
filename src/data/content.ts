/**
 * Conteúdo estático do site (fácil de editar).
 * As imagens são importadas de src/assets e podem ser substituídas mantendo o nome do arquivo.
 */
import {
  Boxes,
  Bot,
  Braces,
  Brush,
  Container,
  Database,
  FileCode2,
  Gauge,
  Gitlab,
  Github,
  Globe,
  Layers,
  LayoutTemplate,
  Lock,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  PanelsTopLeft,
  Search,
  Server,
  ServerCog,
  ShoppingCart,
  Smartphone,
  Code2,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

import academia from "@/assets/project-academia.jpg";
import advogado from "@/assets/project-advogado.jpg";
import autoescola from "@/assets/project-autoescola.jpg";
import clinica from "@/assets/project-clinica.jpg";
import petshop from "@/assets/project-petshop.jpg";
import restaurante from "@/assets/project-restaurante.jpg";

export const heroBadges = [
  "Sites rápidos",
  "Responsivo",
  "Integrações",
  "Automações",
  "Suporte",
] as const;

export const partners = [
  {
    company: "Agromundi",
    project: "Sistema de Gestão Agro",
    initials: "AG",
    quote:
      "Desenvolvemos um sistema web de gestão para o nosso negócio do agronegócio que transformou totalmente a operação. A equipe entregou um painel de controle com indicadores em tempo real, controle de estoque, gestão de fazendas e integração com nossos fornecedores. Depois da implantação, ganhamos eficiência operacional, melhor rastreabilidade e tomada de decisão baseada em dados. Recomendo para qualquer empresa do setor.",
  },
  {
    company: "Associação Amigos do Bem",
    project: "Automação de Cadastro",
    initials: "AB",
    quote:
      "Implementaram uma automação completa para coleta de cadastro de participantes em nossos eventos sociais. Antes, o processo era manual e levava dias; agora, com o formulário automatizado e integração com nossa base, os participantes se inscrevem em minutos e os dados chegam consolidados ao nosso time. Isso aumentou a taxa de confirmação e reduziu o esforço da equipe de organização.",
  },
  {
    company: "Distribuidora Sol",
    project: "Gestão com Dashboard",
    initials: "DS",
    quote:
      "Recebemos um software web de gestão com dashboard completo que nos dá visibilidade sobre vendas, clientes e performance dos times. O dashboard é claro, configurável e nos permite criar relatórios rápidos para diretoria. A adoção da ferramenta foi tranquila e trouxe ganhos imediatos na governança e no acompanhamento de metas.",
  },
] as const;

export const credibility = [
  {
    icon: Palette,
    title: "Design profissional",
    text: "Interfaces sob medida, sem cara de template pronto.",
  },
  {
    icon: Gauge,
    title: "Alta performance",
    text: "Carregamento em menos de 2 segundos e nota alta no Lighthouse.",
  },
  {
    icon: Search,
    title: "Otimização para Google",
    text: "Estrutura semântica, metadados e velocidade que rankeiam.",
  },
  {
    icon: MessageCircle,
    title: "Integração com WhatsApp",
    text: "Botões e formulários que enviam o lead direto para o seu celular.",
  },
  {
    icon: Server,
    title: "Hospedagem",
    text: "Infraestrutura em nuvem com CDN global e deploy contínuo.",
  },
  {
    icon: Globe,
    title: "Domínio",
    text: "Registro, configuração de DNS e e-mail profissional.",
  },
  {
    icon: Lock,
    title: "Segurança",
    text: "Certificado SSL, backups e proteção contra ataques comuns.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsividade",
    text: "Experiência impecável do celular ao monitor ultrawide.",
  },
] as const;

export const services = [
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    text: "Páginas de conversão focadas em uma única ação: gerar contato e venda.",
  },
  {
    icon: PanelsTopLeft,
    title: "Sites Institucionais",
    text: "A presença digital da sua empresa com autoridade, clareza e credibilidade.",
  },
  {
    icon: ShoppingCart,
    title: "Lojas Virtuais",
    text: "E-commerce com checkout rápido, meios de pagamento e gestão simples.",
  },
  {
    icon: Boxes,
    title: "Sistemas Web",
    text: "Painéis, áreas de cliente e sistemas internos sob medida para o seu processo.",
  },
  {
    icon: Workflow,
    title: "Automação",
    text: "Fluxos automáticos entre site, CRM, planilhas, e-mail e WhatsApp.",
  },
  {
    icon: Bot,
    title: "Chatbots com IA",
    text: "Atendimento 24/7 que qualifica leads e responde dúvidas com precisão.",
  },
] as const;

export const processSteps = [
  { title: "Briefing", text: "Entendemos o negócio, o público e as metas do projeto." },
  { title: "Planejamento", text: "Arquitetura de páginas, conteúdo e estratégia de conversão." },
  { title: "Design", text: "Protótipo navegável com a identidade visual da sua marca." },
  { title: "Desenvolvimento", text: "Código limpo, rápido e responsivo em todos os dispositivos." },
  { title: "Testes", text: "Performance, formulários e compatibilidade validados." },
  { title: "Publicação", text: "Deploy, domínio, SSL e monitoramento configurados." },
  { title: "Suporte", text: "Acompanhamento contínuo, ajustes e evolução do site." },
] as const;

export const projects = [
  {
    image: academia,
    category: "Academia",
    name: "Iron Pulse Fitness",
    description:
      "Site com planos, agendamento de aula experimental e integração direta com o WhatsApp da recepção.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    image: clinica,
    category: "Clínica",
    name: "Clínica Vitalis",
    description:
      "Portal de especialidades médicas com agendamento online e área de convênios.",
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    image: restaurante,
    category: "Restaurante",
    name: "Cucina Rossi",
    description:
      "Cardápio digital, reservas de mesa e pedidos por WhatsApp em uma experiência mobile-first.",
    tech: ["Next.js", "Tailwind", "Sanity"],
  },
  {
    image: advogado,
    category: "Advocacia",
    name: "Moretti Advogados",
    description:
      "Site institucional com áreas de atuação, blog jurídico e captação qualificada de casos.",
    tech: ["React", "TypeScript", "Node.js"],
  },
  {
    image: petshop,
    category: "Pet Shop",
    name: "Patas & Cia",
    description:
      "Loja virtual com catálogo de produtos, agendamento de banho e tosa e cupons.",
    tech: ["Next.js", "Stripe", "PostgreSQL"],
  },
  {
    image: autoescola,
    category: "Auto Escola",
    name: "Auto Escola Rota Certa",
    description:
      "Matrícula online, simulado de provas e painel administrativo para as turmas.",
    tech: ["React", "Python", "Flask"],
  },
] as const;

export const technologies = [
  { name: "HTML", icon: FileCode2 },
  { name: "CSS", icon: Brush },
  { name: "JavaScript", icon: Braces },
  { name: "TypeScript", icon: Braces },
  { name: "React", icon: Layers },
  { name: "Next.js", icon: PanelsTopLeft },
  { name: "Node.js", icon: Server },
  { name: "Python", icon: Code2 },
  { name: "Flask", icon: ServerCog },
  { name: "PostgreSQL", icon: Database },
  { name: "SQLite", icon: Database },
  { name: "Git", icon: Gitlab },
  { name: "GitHub", icon: Github },
  { name: "Docker", icon: Container },
] as const;

export const plans = [
  {
    name: "Landing Page",
    price: "A partir de R$ 1.490",
    highlight: false,
    icon: Zap,
    description: "Ideal para campanhas, lançamentos e captação de leads.",
    features: [
      "Página única de alta conversão",
      "Design exclusivo e responsivo",
      "Integração com WhatsApp",
      "Google Analytics configurado",
      "Publicação e domínio configurados",
    ],
  },
  {
    name: "Site Institucional",
    price: "A partir de R$ 2.990",
    highlight: true,
    icon: Sparkles,
    description: "A escolha da maioria das empresas que querem autoridade online.",
    features: [
      "Até 6 páginas sob medida",
      "Blog e área de conteúdo",
      "Performance otimizada",
      "Formulários e integrações",
      "Hospedagem, SSL e suporte 60 dias",
    ],
  },
  {
    name: "Sistema Personalizado",
    price: "Sob orçamento",
    highlight: false,
    icon: Smartphone,
    description: "Para operações que precisam de software feito sob medida.",
    features: [
      "Levantamento completo de requisitos",
      "Painéis, login e permissões",
      "Automações e integrações via API",
      "Banco de dados dedicado",
      "Evolução contínua do produto",
    ],
  },
] as const;

export const faq = [
  {
    q: "Quanto tempo leva para o site ficar pronto?",
    a: "Uma landing page fica pronta em cerca de 7 dias úteis. Sites institucionais levam de 2 a 4 semanas e sistemas personalizados dependem do escopo definido no briefing.",
  },
  {
    q: "O site funciona bem no celular?",
    a: "Sim. Todo projeto é desenvolvido mobile-first e testado em celulares, tablets e desktops antes da publicação.",
  },
  {
    q: "Vocês cuidam da hospedagem e do domínio?",
    a: "Cuidamos de todo o processo: registro do domínio, DNS, certificado SSL, hospedagem em nuvem com CDN e e-mail profissional.",
  },
  {
    q: "O site já vem otimizado para o Google?",
    a: "Sim. Entregamos estrutura semântica, metadados, sitemap, imagens otimizadas e velocidade de carregamento acima de 95 no Lighthouse.",
  },
  {
    q: "Consigo editar o conteúdo depois?",
    a: "Podemos integrar um painel de conteúdo para que você edite textos, imagens e posts sem depender de programação.",
  },
  {
    q: "Como funciona o suporte após a entrega?",
    a: "Todo projeto inclui um período de suporte gratuito para ajustes. Depois disso, oferecemos planos mensais de manutenção e evolução.",
  },
] as const;

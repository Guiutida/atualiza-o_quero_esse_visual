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

import agromundi from "@/assets/project-agromundi.jpg";
import autoWhats1 from "@/assets/project-auto-whatsapp-1.jpg";
import autoWhats2 from "@/assets/project-auto-whatsapp-2.jpg";
import conecta from "@/assets/project-conecta.jpg";
import petetop from "@/assets/project-petetop.jpg";
import sinconvinha from "@/assets/project-sinconvinha.jpg";

export const heroBadges = [
  "Sites de Alta Conversão",
  "Automações de Processos",
  "Agentes de IA no WhatsApp",
  "Sistemas Web Sob Medida",
  "Integrações via API",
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
    slug: "agromundi",
    image: agromundi,
    category: "Sistema Web",
    name: "Agromundi",
    description:
      "Sistema de gestão para o agronegócio com painel de indicadores em tempo real, controle de estoque, gestão de fazendas e integração com fornecedores.",
    benefit: "Operação centralizada e decisões baseadas em dados",
    tech: ["React", "Node.js", "PostgreSQL"],
    url: "",
    challenge:
      "A operação era controlada por planilhas separadas, sem visão consolidada de estoque, fazendas e fornecedores.",
    solution:
      "Desenvolvemos um sistema web com painel de indicadores em tempo real, módulos de estoque e fazendas e integração com fornecedores.",
    result:
      "A empresa passou a acompanhar a operação em um só lugar, com mais rastreabilidade e agilidade nas decisões.",
  },
  {
    slug: "conecta",
    image: conecta,
    category: "Plataforma",
    name: "Conecta",
    description:
      "Plataforma de gestão rural com cadastros, relatórios e acompanhamento de operações no campo.",
    benefit: "Acompanhamento das operações do campo em tempo real",
    tech: ["React", "TypeScript", "PostgreSQL"],
    url: "https://www.ruralgestor.com/",
    challenge:
      "Os registros das atividades no campo chegavam atrasados e dispersos, dificultando o controle da produção.",
    solution:
      "Criamos uma plataforma com cadastros organizados, relatórios e acompanhamento contínuo das operações.",
    result:
      "Registro das atividades ficou padronizado e a equipe passou a ter relatórios claros para acompanhar a produção.",
  },
  {
    slug: "sinconvinha",
    image: sinconvinha,
    category: "Site",
    name: "Sinconvinha",
    description:
      "Projeto em breve — detalhes e prévia serão adicionados nesta vitrine.",
    benefit: "Presença digital mais profissional",
    tech: ["React", "Tailwind"],
    url: "",
    challenge: "A marca precisava de uma presença digital própria e profissional.",
    solution: "Estamos desenvolvendo um site institucional moderno, rápido e responsivo.",
    result: "Detalhes e prévia completa serão publicados em breve nesta vitrine.",
  },
  {
    slug: "pet-e-top",
    image: petetop,
    category: "Landing Page",
    name: "Pet é Top",
    description:
      "Landing page / vitrine virtual com destaque para produtos e serviços e contato direto pelo WhatsApp.",
    benefit: "Caminho mais simples para receber contatos",
    tech: ["React", "Tailwind", "WhatsApp"],
    url: "",
    challenge:
      "Os produtos e serviços eram divulgados apenas nas redes sociais, sem um canal próprio de contato.",
    solution:
      "Criamos uma vitrine virtual responsiva com destaque para produtos e serviços e botão direto para o WhatsApp.",
    result:
      "A loja passou a ter presença digital profissional e um caminho direto para o cliente pedir orçamento.",
  },
  {
    slug: "vitta-odonto",
    image: autoWhats1,
    category: "Automação",
    name: "Vitta Odonto",
    description:
      "Atendimento automatizado no WhatsApp com IA: responde dúvidas, qualifica pacientes e agenda consultas 24/7.",
    benefit: "Processo de atendimento mais rápido, 24 horas por dia",
    tech: ["IA", "WhatsApp API", "n8n"],
    url: "",
    challenge:
      "A recepção não conseguia responder todas as mensagens do WhatsApp, principalmente fora do horário comercial.",
    solution:
      "Implantamos um agente de IA no WhatsApp que responde dúvidas frequentes, qualifica pacientes e encaminha o agendamento.",
    result:
      "Atendimento disponível 24/7 e equipe liberada para focar nos pacientes na clínica.",
  },
  {
    slug: "nova-imoveis",
    image: autoWhats2,
    category: "Automação",
    name: "Nova Imóveis",
    description:
      "Agente de IA no WhatsApp que capta leads, envia imóveis compatíveis e registra tudo no CRM automaticamente.",
    benefit: "Captação de leads organizada e automatizada",
    tech: ["IA", "WhatsApp API", "CRM"],
    url: "",
    challenge:
      "Os leads chegavam por vários canais e se perdiam antes de serem registrados pelos corretores.",
    solution:
      "Criamos um agente de IA que capta o lead no WhatsApp, entende o perfil de busca, envia imóveis compatíveis e registra tudo no CRM.",
    result:
      "Nenhum contato se perde e os corretores recebem leads já qualificados dentro do CRM.",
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
    name: "Site / Landing Page",
    price: "Sob orçamento",
    highlight: false,
    icon: Zap,
    description: "Presença digital de alta conversão para atrair e converter clientes.",
    features: [
      "Design exclusivo e responsivo",
      "Otimizado para velocidade e Google (SEO)",
      "Formulários com envio automático",
      "Google Analytics e métricas",
      "Publicação, SSL e suporte",
    ],
  },
  {
    name: "Automação & Agentes de IA",
    price: "Sob orçamento",
    highlight: true,
    icon: Bot,
    description: "Atendimento inteligente no WhatsApp e automação de processos internos.",
    features: [
      "Atendimento automático 24/7 no WhatsApp",
      "Agente de IA treinado para sua empresa",
      "Qualificação de leads e agendamento automático",
      "Integração com CRM, planilhas e sistemas",
      "Redução de custos operacionais",
    ],
  },
  {
    name: "Sistemas Web Sob Medida",
    price: "Sob orçamento",
    highlight: false,
    icon: Workflow,
    description: "Plataformas, painéis e softwares customizados para sua operação.",
    features: [
      "Arquitetura de software sob medida",
      "Dashboards e indicadores em tempo real",
      "Integrações via API e banco dedicado",
      "Painéis com gestão de permissões",
      "Suporte e evolução contínua",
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

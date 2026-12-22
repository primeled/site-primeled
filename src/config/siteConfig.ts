/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DE PLACEHOLDERS — PRIME LED EVENTOS
 * ============================================================================
 * Substitua os valores marcados com [PLACEHOLDER_*] pelos dados reais antes
 * da publicação final do site.
 */

export const SITE_CONFIG = {
  brandName: 'Prime LED Eventos',
  logoUrl: '/images/site/logo.jpg',
  heroImageUrl: '/images/site/hero-panel.jpg',
  whyPrimeImageUrl: '/images/site/why-prime.jpg',

  // WhatsApp oficial (DDI + DDD + Número)
  whatsappNumber: '5521984083275',
  whatsappDefaultMessage:
    'Olá, equipe Prime LED Eventos! Gostaria de solicitar um orçamento para locação de painel de LED no Rio de Janeiro.',
  serviceArea: 'Atendemos em todo o estado do Rio de Janeiro',

  // Dados do Perfil da Empresa no Google Maps
  googleRating: '5.0',
  googleReviewCount: '100% 5 estrelas',
  googleProfileUrl: 'https://maps.app.goo.gl/Zsz3DJ8i3FPUoCXm6',

  // Métricas de autoridade
  metrics: {
    eventsDelivered: '+500', // [QTD_EVENTOS_REALIZADOS]
    satisfactionLabel: '#1 em avaliações no Google',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  featured?: boolean;
  imagePlaceholderLabel: string;
  /** Caminho para foto real quando disponível */
  imageUrl?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'indoor',
    title: 'Painel de LED Indoor',
    subtitle: 'Alta definição para ambientes internos',
    description:
      'Ideal para congressos, convenções, casamentos e lançamentos de marca com nitidez extrema mesmo a curta distância.',
    specs: ['Pitch P2.6 / P2.9 / P3.9', 'Contraste profundo sem reflexo', 'Montagem modular sob medida'],
    featured: false,
    imagePlaceholderLabel: '[FOTO_REAL_PAINEL_INDOOR]',
    imageUrl: '/images/site/service-indoor.jpg',
  },
  {
    id: 'outdoor',
    title: 'Painel de LED Outdoor',
    subtitle: 'Brilho intenso sob luz solar e chuva',
    description:
      'Módulos com proteção IP65 e altíssimo brilho para shows, festivais, transmissões esportivas e grandes áreas externas.',
    specs: ['Alto brilho (5.500+ nits)', 'Resistente à chuva (IP65)', 'Visibilidade a longas distâncias'],
    featured: true,
    imagePlaceholderLabel: '[FOTO_REAL_PAINEL_OUTDOOR]',
    imageUrl: '/images/site/service-outdoor.jpg',
  },
  {
    id: 'estruturas',
    title: 'Eventos & Estruturas',
    subtitle: 'Solução completa de palco e operação',
    description:
      'Box truss, pórticos, testeiras para feiras e cenografia em LED com técnico dedicado durante toda a programação.',
    specs: ['Box Truss e Pórticos', 'Processadoras 4K / Novastar', 'Operador técnico no local'],
    featured: false,
    imagePlaceholderLabel: '[FOTO_REAL_ESTRUTURA_EVENTO]',
    imageUrl: '/images/site/service-structures.jpg',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  timing: string;
  description: string;
  accent: 'orange' | 'dark';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Pedido de orçamento',
    timing: 'Resposta rápida',
    description:
      'Você informa a data, o local e o tipo de evento pelo WhatsApp ou formulário em menos de 1 minuto.',
    accent: 'orange',
  },
  {
    step: '02',
    title: 'Definição técnica e disponibilidade',
    timing: 'Projeto sob medida',
    description:
      'Recomendamos o tamanho e a resolução ideais (Indoor ou Outdoor) e reservamos os equipamentos para sua data.',
    accent: 'dark',
  },
  {
    step: '03',
    title: 'Montagem e operação',
    timing: 'Pontualidade rigorosa',
    description:
      'Nossa equipe chega antes do prazo, realiza a montagem limpa, testes de sinal e alinhamento completo.',
    accent: 'orange',
  },
  {
    step: '04',
    title: 'Evento realizado com suporte total',
    timing: 'Tranquilidade 100%',
    description:
      'Técnico de plantão acompanhando a execução do início ao fim e desmontagem ágil após o encerramento.',
    accent: 'dark',
  },
];

export type PortfolioCategory = 'Todos' | 'Corporativo' | 'Casamento' | 'Show' | 'Feira';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'Todos'>;
  tags: string[];
  description: string;
  dimensions: string;
  imagePlaceholderLabel: string;
  imageUrl?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'corp-1',
    title: 'Convenção Nacional — Painel Panorâmico 8x3m',
    category: 'Corporativo',
    tags: ['Corporativo', 'Indoor P2.6', 'Cenografia'],
    description:
      'Painel central de ultra definição integrado à cenografia do palco para apresentações executivas e transmissão simultânea.',
    dimensions: '8m x 3m • P2.6mm',
    imagePlaceholderLabel: '[FOTO_PORTFOLIO_CORPORATIVO]',
    imageUrl: '/images/site/portfolio-corporativo.jpg',
  },
  {
    id: 'show-1',
    title: 'Festival & Transmissão ao Vivo — Painel Outdoor',
    category: 'Show',
    tags: ['Show', 'Outdoor IP65', 'Transmissão'],
    description:
      'Estrutura completa de LED de alto brilho para visualização nítida durante o dia e impacto visual máximo à noite.',
    dimensions: '10m x 4m • P3.9mm Outdoor',
    imagePlaceholderLabel: '[FOTO_PORTFOLIO_SHOW]',
    imageUrl: '/images/site/portfolio-show.jpg',
  },
  {
    id: 'casamento-1',
    title: 'Evento Social ao Ar Livre — Painel & Sonorização',
    category: 'Casamento',
    tags: ['Casamento', 'Ao Ar Livre', 'Operação Técnica'],
    description:
      'Acabamento discreto e elegante para projeção de retrospectiva, banda ao vivo e visuais sincronizados.',
    dimensions: '5m x 3m • P2.9mm',
    imagePlaceholderLabel: '[FOTO_PORTFOLIO_CASAMENTO]',
    imageUrl: '/images/site/why-prime.jpg',
  },
  {
    id: 'feira-1',
    title: 'Festival & Feira Noturna — Palco & Painel LED',
    category: 'Feira',
    tags: ['Feira', 'Palco LED', 'Alto Fluxo'],
    description:
      'Atração imediata de visitantes com painel de LED central e estrutura de box truss completa.',
    dimensions: '6m x 3m • P2.9mm',
    imagePlaceholderLabel: '[FOTO_PORTFOLIO_FEIRA]',
    imageUrl: '/images/site/portfolio-feira.jpg',
  },
];

export interface TestimonialItem {
  id: string;
  author: string;
  roleOrEvent: string;
  rating: number;
  quote: string;
  sourceLabel: string;
  printPlaceholderLabel: string;
  avatarUrl?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    author: 'Juliana Mesquita',
    roleOrEvent: 'Avaliação no Google • um mês atrás',
    rating: 5,
    quote:
      'Passando pra avaliar o led e a empresa. Ótimo atendimento, bom preço, responsáveis, ótima qualidade. Muito bom. Voltarei a fechar mais vezes. Recomendo.',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
  {
    id: 'rev-2',
    author: 'Bárbara Maria',
    roleOrEvent: 'Avaliação no Google • 5 estrelas',
    rating: 5,
    quote:
      'Desde o primeiro contato, fui surpreendida pelo profissionalismo, qualidade do atendimento e atenção em cada detalhe. Toda a estrutura oferecida e o suporte durante todo o processo fizeram a diferença. Recomendo de olhos fechados!',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
  {
    id: 'rev-3',
    author: 'Denis De Lima Pereira',
    roleOrEvent: 'Avaliação no Google • uma semana atrás',
    rating: 5,
    quote:
      'Ótima experiência, profissionalismo e comprometimento com os serviços oferecidos!! Recomendo para todos que precisam de uma ótima prestação de serviços!! Super indico!!!!',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
  {
    id: 'rev-4',
    author: 'Ellysa Lopes',
    roleOrEvent: 'Avaliação no Google • um mês atrás',
    rating: 5,
    quote:
      'Gostaria de deixar meu agradecimento a toda a equipe pelo excelente atendimento e suporte prestado do início ao fim. Agradeço por toda a atenção, paciência e disponibilidade para esclarecer cada dúvida.',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
  {
    id: 'rev-5',
    author: 'Neo Print',
    roleOrEvent: 'Avaliação no Google • 3 semanas atrás',
    rating: 5,
    quote:
      'A empresa é ótima! Atendimento bom e técnico muito gente boa que ficou no evento.',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
  {
    id: 'rev-6',
    author: 'Lineu Rocha',
    roleOrEvent: 'Avaliação no Google • 3 semanas atrás',
    rating: 5,
    quote:
      'Tive uma experiência muito boa. Educados, pontuais e atenciosos. Recomendo.',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
  {
    id: 'rev-7',
    author: 'Danielle Silva',
    roleOrEvent: 'Avaliação no Google • um mês atrás',
    rating: 5,
    quote:
      'Serviço simplesmente perfeito, tudo muito bem alinhado! Ótimos profissionais!',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
  {
    id: 'rev-8',
    author: 'Orthopride Botafogo',
    roleOrEvent: 'Avaliação no Google • um mês atrás',
    rating: 5,
    quote:
      'Serviço e produto de muita qualidade, ótimos profissionais!',
    sourceLabel: 'Avaliação verificada no Google',
    printPlaceholderLabel: 'Google Verificado',
  },
];

export const MARQUEE_ITEMS = [
  'Painéis Indoor',
  'Painéis Outdoor',
  'Montagem Pontual',
  '#1 no Google',
  'Suporte Técnico',
];

export const FAQ_ITEMS = [
  {
    question: 'Com quanta antecedência devo reservar o painel de LED?',
    answer:
      'Recomendamos reservar assim que tiver a data e o local definidos, especialmente em fins de semana e meses de alta temporada. Também atendemos demandas de última hora conforme disponibilidade.',
  },
  {
    question: 'A montagem, desmontagem e operador técnico estão inclusos?',
    answer:
      'Sim. Todos os nossos orçamentos incluem transporte, montagem estrutural, configuração de vídeo e acompanhamento técnico durante o evento (ou conforme escopo combinado).',
  },
  {
    question: 'Qual a diferença entre painel Indoor e Outdoor?',
    answer:
      'O painel Indoor tem maior densidade de pixels para visualização próxima em ambientes fechados. O Outdoor possui proteção IP65 contra chuva e brilho intenso para visibilidade perfeita sob luz solar.',
  },
  {
    question: 'Vocês atendem eventos corporativos, shows, feiras e casamentos?',
    answer:
      'Sim! Adaptamos as dimensões, o formato (parede, pórtico, testeira ou totem) e a estrutura de box truss para cada tipo de evento.',
  },
];

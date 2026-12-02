export type EditoriaSlug =
  | 'ia'
  | 'tecnologia'
  | 'ciberseguranca'
  | 'mercados'
  | 'geopolitica'
  | 'mundo'
  | 'esportes'
  | 'astronomia';

export type ImpactLevel = 'urgente' | 'alto' | 'normal';

export interface EditoriaConfig {
  slug: EditoriaSlug;
  nome: string;
  nomeCurto: string;
  descricao: string;
  seoTitle: string;
  seoDescription: string;
  /** Cor principal da editoria (hex para SVG e estilos dinâmicos) */
  accentHex: string;
  accentSecondaryHex: string;
  /** Classes Tailwind para badges e abas ativas */
  badgeClass: string;
  tabActiveClass: string;
  dotClass: string;
  borderClass: string;
  iconKey: EditoriaSlug;
}

export const EDITORIAS: EditoriaConfig[] = [
  {
    slug: 'ia',
    nome: 'Inteligência Artificial',
    nomeCurto: 'IA',
    descricao:
      'Modelos fundacionais, avanços em pesquisa, movimentos das big techs e regulação global de IA.',
    seoTitle: 'Inteligência Artificial — Modelos, Big Techs e Regulação',
    seoDescription:
      'Cobertura em tempo real sobre inteligência artificial, novos modelos, laboratórios de pesquisa, chips de IA e regulação internacional.',
    accentHex: '#7C3AED',
    accentSecondaryHex: '#C084FC',
    badgeClass:
      'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300 border-violet-200 dark:border-violet-800/60',
    tabActiveClass:
      'bg-violet-600 text-white border-violet-600 dark:bg-violet-500 dark:border-violet-500',
    dotClass: 'bg-violet-500',
    borderClass: 'border-violet-500',
    iconKey: 'ia',
  },
  {
    slug: 'tecnologia',
    nome: 'Tecnologia',
    nomeCurto: 'Tecnologia',
    descricao:
      'Hardware, software, semicondutores, startups, infraestrutura em nuvem e inovação global.',
    seoTitle: 'Tecnologia — Hardware, Software, Startups e Inovação',
    seoDescription:
      'Briefings editoriais sobre tecnologia global, big techs, semicondutores, computação em nuvem, startups e lançamentos estratégicos.',
    accentHex: '#0284C7',
    accentSecondaryHex: '#38BDF8',
    badgeClass:
      'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800/60',
    tabActiveClass:
      'bg-sky-600 text-white border-sky-600 dark:bg-sky-500 dark:border-sky-500',
    dotClass: 'bg-sky-500',
    borderClass: 'border-sky-500',
    iconKey: 'tecnologia',
  },
  {
    slug: 'ciberseguranca',
    nome: 'Cibersegurança',
    nomeCurto: 'Cibersegurança',
    descricao:
      'Vulnerabilidades críticas (zero-day), ransomware, vazamentos de dados e inteligência de ameaças.',
    seoTitle: 'Cibersegurança — Vulnerabilidades, Ataques e Vazamentos',
    seoDescription:
      'Monitoramento de cibersegurança global: falhas críticas, ataques de ransomware, vazamentos corporativos e alertas de defesa digital.',
    accentHex: '#DC2626',
    accentSecondaryHex: '#F87171',
    badgeClass:
      'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300 border-red-200 dark:border-red-800/60',
    tabActiveClass:
      'bg-red-600 text-white border-red-600 dark:bg-red-500 dark:border-red-500',
    dotClass: 'bg-red-500',
    borderClass: 'border-red-500',
    iconKey: 'ciberseguranca',
  },
  {
    slug: 'mercados',
    nome: 'Mercados & Bolsas',
    nomeCurto: 'Mercados',
    descricao:
      'Bolsas internacionais, decisões de bancos centrais, juros, inflação, commodities e ativos digitais.',
    seoTitle: 'Mercados & Bolsas — Economia Global, Juros e Finanças',
    seoDescription:
      'Inteligência financeira em português: bolsas mundiais, Federal Reserve, BCE, câmbio, commodities, balanços corporativos e mercado cripto.',
    accentHex: '#059669',
    accentSecondaryHex: '#34D399',
    badgeClass:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60',
    tabActiveClass:
      'bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-500 dark:border-emerald-500',
    dotClass: 'bg-emerald-500',
    borderClass: 'border-emerald-500',
    iconKey: 'mercados',
  },
  {
    slug: 'geopolitica',
    nome: 'Geopolítica',
    nomeCurto: 'Geopolítica',
    descricao:
      'Relações internacionais, comércio exterior, sanções, segurança energética e diplomacia estratégica.',
    seoTitle: 'Geopolítica — Diplomacia, Comércio Global e Energia',
    seoDescription:
      'Análises e briefings sobre geopolítica, relações internacionais, acordos comerciais, segurança energética e disputas estratégicas globais.',
    accentHex: '#D97706',
    accentSecondaryHex: '#FBBF24',
    badgeClass:
      'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800/60',
    tabActiveClass:
      'bg-amber-600 text-white border-amber-600 dark:bg-amber-500 dark:border-amber-500',
    dotClass: 'bg-amber-500',
    borderClass: 'border-amber-500',
    iconKey: 'geopolitica',
  },
  {
    slug: 'mundo',
    nome: 'Mundo',
    nomeCurto: 'Mundo',
    descricao:
      'Principais acontecimentos internacionais de alto impacto em clima, ciência, sociedade e políticas públicas.',
    seoTitle: 'Mundo — Principais Notícias Internacionais de Alto Impacto',
    seoDescription:
      'Acompanhe os principais acontecimentos mundiais com briefings claros em português e transparência total das fontes internacionais.',
    accentHex: '#4F46E5',
    accentSecondaryHex: '#818CF8',
    badgeClass:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60',
    tabActiveClass:
      'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500',
    dotClass: 'bg-indigo-500',
    borderClass: 'border-indigo-500',
    iconKey: 'mundo',
  },
  {
    slug: 'esportes',
    nome: 'Esportes',
    nomeCurto: 'Esportes',
    descricao:
      'Fórmula 1, MotoGP e futebol das principais ligas mundiais: Premier League, Champions League, La Liga e Brasileirão.',
    seoTitle: 'Esportes — Fórmula 1, MotoGP e Futebol das Maiores Ligas',
    seoDescription:
      'Notícias reais e briefings em português sobre Fórmula 1, MotoGP e o melhor do futebol mundial nas grandes ligas europeias e sul-americanas.',
    accentHex: '#EA580C',
    accentSecondaryHex: '#FB923C',
    badgeClass:
      'bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300 border-orange-200 dark:border-orange-800/60',
    tabActiveClass:
      'bg-orange-600 text-white border-orange-600 dark:bg-orange-500 dark:border-orange-500',
    dotClass: 'bg-orange-500',
    borderClass: 'border-orange-500',
    iconKey: 'esportes',
  },
  {
    slug: 'astronomia',
    nome: 'Astro Política & Espaço',
    nomeCurto: 'Astro Política',
    descricao:
      'Astronomia, corrida espacial e astropolítica: foguetes e lançamentos (SpaceX, NASA, China/CNSA), militarização da órbita, satélites estratégicos e descobertas do universo.',
    seoTitle: 'Astro Política & Espaço — Astronomia, Foguetes, SpaceX, China e Corrida Espacial',
    seoDescription:
      'Notícias reais sobre astropolítica, corrida espacial entre potências, lançamentos de foguetes da SpaceX e China, missões da NASA, defesa orbital e astronomia.',
    accentHex: '#0891B2',
    accentSecondaryHex: '#22D3EE',
    badgeClass:
      'bg-cyan-100 text-cyan-900 dark:bg-cyan-950/70 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800/60',
    tabActiveClass:
      'bg-cyan-600 text-white border-cyan-600 dark:bg-cyan-500 dark:border-cyan-500',
    dotClass: 'bg-cyan-500',
    borderClass: 'border-cyan-500',
    iconKey: 'astronomia',
  },
];

export const EDITORIA_MAP: Record<EditoriaSlug, EditoriaConfig> =
  EDITORIAS.reduce(
    (acc, item) => {
      acc[item.slug] = item;
      return acc;
    },
    {} as Record<EditoriaSlug, EditoriaConfig>
  );

export const IMPACT_CONFIG: Record<
  ImpactLevel,
  { label: string; className: string; pulse?: boolean }
> = {
  urgente: {
    label: 'Urgente',
    className:
      'bg-rose-600 text-white dark:bg-rose-500/90 dark:text-white border-rose-700/20',
    pulse: true,
  },
  alto: {
    label: 'Alto Impacto',
    className:
      'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 border-slate-900/10',
  },
  normal: {
    label: 'Análise',
    className:
      'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
  },
};

/**
 * Configuração central do portal.
 * Altere aqui o nome, domínio, e-mail, redes sociais e flags de monetização em um único lugar.
 */
export const siteConfig = {
  name: 'Pulso Global',
  shortName: 'Pulso Global',
  tagline: 'Inteligência Global e Curadoria Editorial em Tempo Real',
  description:
    'Portal brasileiro de notícias e inteligência global. Briefings originais em português sobre IA, Tecnologia, Cibersegurança, Mercados, Geopolítica e Mundo, com curadoria transparente das principais fontes internacionais.',
  url: 'https://pulsoglobal.app.br',
  locale: 'pt_BR',
  lang: 'pt-BR',
  email: 'contato@pulsoglobal.app.br',
  publisherName: 'Pulso Global Mídia Digital',
  copyrightYear: new Date().getFullYear(),

  // Redes sociais (altere conforme suas contas oficiais)
  social: {
    twitterHandle: '@pulsoglobalbr',
    twitterUrl: 'https://x.com/pulsoglobalbr',
    linkedinUrl: 'https://linkedin.com/company/pulsoglobalbr',
    githubUrl: 'https://github.com/pulsoglobal',
    rssUrl: '/sitemap-index.xml',
  },

  // Monetização (Google AdSense)
  // Script principal + meta tag + ads.txt ficam ativos com o ADSENSE_CLIENT_ID abaixo (para revisão e Auto Ads).
  // Mude ADS_ENABLED para true quando quiser ativar também os 3 blocos manuais com os IDs reais dos slots.
  ads: {
    ADS_ENABLED: false,
    ADSENSE_CLIENT_ID: 'ca-pub-3914433620884990',
    slots: {
      topBanner: '1111111111',
      inFeed: '2222222222',
      articleMid: '3333333333',
    },
  },

  // Newsletter (pronto para conectar ConvertKit, Beehiiv, Brevo ou Cloudflare Worker)
  newsletter: {
    enabled: true,
    actionUrl: '', // Deixe vazio para modo demonstração local; preencha com endpoint real depois
    title: 'Briefing Matinal do Pulso Global',
    subtitle:
      'Receba às 7h os 5 movimentos mais importantes em IA, mercados, cibersegurança e geopolítica — direto em português.',
  },
} as const;

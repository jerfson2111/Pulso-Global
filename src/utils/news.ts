import type { CollectionEntry } from 'astro:content';
import { EDITORIA_MAP, type EditoriaSlug } from '../config/siteConfig';

export type NoticiaEntry = CollectionEntry<'noticias'>;

/**
 * Ordena notícias por data de publicação decrescente (mais recentes primeiro).
 */
export function sortNoticias(noticias: NoticiaEntry[]): NoticiaEntry[] {
  return [...noticias].sort(
    (a, b) =>
      b.data.data_publicacao.getTime() - a.data.data_publicacao.getTime()
  );
}

/**
 * Ordenação especial para a aba "Últimas":
 * Mantém as notícias mais recentes no topo, mas dá impulso editorial para matérias
 * quentes de grande impacto ("urgente" +6h, "alto" +3h) para que sempre fiquem em cima.
 */
export function sortUltimasQuentes(noticias: NoticiaEntry[]): NoticiaEntry[] {
  const boostMs = (impacto: NoticiaEntry['data']['impacto']) =>
    impacto === 'urgente'
      ? 6 * 60 * 60 * 1000
      : impacto === 'alto'
        ? 3 * 60 * 60 * 1000
        : 0;

  return [...noticias].sort((a, b) => {
    const scoreA = a.data.data_publicacao.getTime() + boostMs(a.data.impacto);
    const scoreB = b.data.data_publicacao.getTime() + boostMs(b.data.impacto);
    return scoreB - scoreA;
  });
}

const PT_STOPWORDS = new Set([
  'com', 'para', 'por', 'uma', 'dos', 'das', 'que', 'apos', 'sobre', 'como',
  'mais', 'nao', 'sua', 'seu', 'pelo', 'pela', 'nos', 'nas', 'perto',
  'proximidades', 'nova', 'novo', 'diz', 'afirma', 'segundo', 'entre', 'contra',
  'forca', 'aerea', 'estados', 'unidos', 'apos', 'durante', 'pode', 'podem',
]);

function extractPtKeywords(str: string): Set<string> {
  const cleaned = str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/([a-z])-(\d+)/g, '$1$2')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return new Set(
    cleaned
      .split(' ')
      .map((w) => (w.length > 4 && w.startsWith('h') ? w.slice(1) : w))
      .filter((w) => w.length >= 3 && !PT_STOPWORDS.has(w))
  );
}

/**
 * Detecta se dois títulos em português tratam do mesmo fato/evento.
 */
export function isSimilarPtTitle(titleA: string, titleB: string): boolean {
  const a = extractPtKeywords(titleA);
  const b = extractPtKeywords(titleB);
  if (a.size < 2 || b.size < 2) return false;
  let overlap = 0;
  for (const w of a) {
    if (b.has(w)) overlap++;
  }
  const minSize = Math.min(a.size, b.size);
  const ratio = overlap / minSize;
  return (overlap >= 3 && ratio >= 0.45) || (minSize <= 4 && overlap >= 2 && ratio >= 0.6);
}

/**
 * Monta a vitrine limpa da Página Inicial:
 * - Mantém todas as notícias antigas vivas nas rotas /noticia/* e /editoria/* (SEO intacto),
 * - Mas na Home carrega apenas até 8 matérias mais recentes por editoria
 *   e elimina automaticamente notícias repetidas sobre o mesmo evento.
 */
export function selectHomeFeedNoticias(
  noticias: NoticiaEntry[],
  maxPerEditoria = 8
): NoticiaEntry[] {
  const ordered = sortUltimasQuentes(noticias);
  const perEdCount: Record<EditoriaSlug, number> = {
    ia: 0,
    tecnologia: 0,
    ciberseguranca: 0,
    mercados: 0,
    geopolitica: 0,
    mundo: 0,
    esportes: 0,
    astronomia: 0,
  };

  const selected: NoticiaEntry[] = [];
  for (const item of ordered) {
    const ed = item.data.editoria;
    if (perEdCount[ed] >= maxPerEditoria) continue;
    // Bloqueia notícias repetidas sobre o mesmo evento na vitrine da Home
    if (selected.some((s) => isSimilarPtTitle(s.data.titulo, item.data.titulo))) {
      continue;
    }
    selected.push(item);
    perEdCount[ed]++;
  }
  return selected;
}

/**
 * Seleciona a notícia Hero principal e as 3 secundárias de maior impacto
 * sempre priorizando as notícias mais recentes (evitando que matérias antigas fiquem presas no topo).
 */
export function selectHeroNoticias(noticias: NoticiaEntry[]): {
  principal: NoticiaEntry | null;
  secundarias: NoticiaEntry[];
} {
  const sorted = sortNoticias(noticias);
  if (sorted.length === 0) {
    return { principal: null, secundarias: [] };
  }

  // Considera apenas o lote mais recente (top 8 por data) para escolher o Destaque Principal
  const janelaRecente = sorted.slice(0, 8);
  const principal =
    janelaRecente.find((n) => n.data.impacto === 'urgente') ||
    janelaRecente.find((n) => n.data.impacto === 'alto') ||
    janelaRecente[0];

  const restantes = sorted.filter((n) => n.id !== principal.id);
  const poolSecundarias = restantes.slice(0, 12);

  // Diversifica editorias entre as 3 secundárias mais recentes
  const secundarias: NoticiaEntry[] = [];
  const usedEditorias = new Set<EditoriaSlug>([principal.data.editoria]);

  for (const item of poolSecundarias) {
    if (secundarias.length >= 3) break;
    if (!usedEditorias.has(item.data.editoria)) {
      secundarias.push(item);
      usedEditorias.add(item.data.editoria);
    }
  }

  for (const item of poolSecundarias) {
    if (secundarias.length >= 3) break;
    if (!secundarias.includes(item)) {
      secundarias.push(item);
    }
  }

  return { principal, secundarias };
}

/**
 * Formata data relativa em PT-BR (ex: "Há 2 h", "Há 1 dia", "28 nov 2026").
 */
export function formatRelativeDate(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMin < 1) return 'Agora mesmo';
  if (diffMin < 60) return `Há ${diffMin} min`;
  if (diffHours < 24) return `Há ${diffHours} h`;
  if (diffDays === 1) return 'Ontem';
  if (diffDays <= 6) return `Há ${diffDays} dias`;

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Formata data completa para páginas de notícia e metadados.
 */
export function formatFullDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  }).format(date);
}

/**
 * Quebra texto longo em parágrafos limpos.
 */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Conta quantas notícias existem por editoria.
 */
export function countByEditoria(
  noticias: NoticiaEntry[]
): Record<EditoriaSlug, number> {
  const counts: Record<EditoriaSlug, number> = {
    ia: 0,
    tecnologia: 0,
    ciberseguranca: 0,
    mercados: 0,
    geopolitica: 0,
    mundo: 0,
    esportes: 0,
    astronomia: 0,
  };
  for (const n of noticias) {
    if (n.data.editoria in counts) {
      counts[n.data.editoria]++;
    }
  }
  return counts;
}

export function getEditoriaConfig(slug: EditoriaSlug) {
  return EDITORIA_MAP[slug];
}

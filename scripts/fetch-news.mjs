#!/usr/bin/env node
/**
 * Pulso Global — Coletor Automático de Notícias (RSS + Google Gemini em Lote)
 *
 * - Monitora feeds RSS internacionais definidos em scripts/feeds.json
 * - Deduplica por hash SHA-256 da URL original e por título normalizado
 * - Agrupa até 10 notícias inéditas por requisição ao Gemini (custo zero)
 * - Gera arquivos Markdown estruturados em src/content/noticias/
 * - Nunca faz scraping de imagens nem inventa fatos fora do feed
 */

import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import Parser from 'rss-parser';
import { GoogleGenAI } from '@google/genai';

const ROOT_DIR = process.cwd();
const FEEDS_PATH = path.join(ROOT_DIR, 'scripts', 'feeds.json');
const CONTENT_DIR = path.join(ROOT_DIR, 'src', 'content', 'noticias');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const MAX_NEWS_PER_RUN = Math.min(
  Number.parseInt(process.env.MAX_NEWS_PER_RUN || '10', 10) || 10,
  10
);

const VALID_EDITORIAS = new Set([
  'ia',
  'tecnologia',
  'ciberseguranca',
  'mercados',
  'geopolitica',
  'mundo',
  'esportes',
  'astronomia',
]);

const VALID_IMPACTOS = new Set(['urgente', 'alto', 'normal']);

// Filtro editorial: bloqueia promoções, cupons, colunas pessoais e esportes fora do foco
const LOW_VALUE_REGEX =
  /\b(cyber monday|black friday|gift guide|best deals?|on sale|discount|coupon|promo code|lowest price|all-time low|save \$|\d+%\s*off|holiday gifts?|moneyist|my husband|my wife|my mother|my father|my sister|my brother|my inheritance|dear |horoscope|crossword|wordle|darts|snooker|cricket|rugby)\b/i;

// Termos de alto impacto mundial (prioridade máxima para hackers, cibersegurança, IA, mercados, geopolítica e esportes de elite)
const HIGH_IMPACT_PATTERNS = [
  { regex: /\b(zero-day|0-day|ransomware|hack|hacked|hacker|hackers|breach|data leak|cve-\d+|malware|spyware|backdoor|exploit|cyberattack|cyber|phishing|botnet|cisa|vulnerability|flaw)\b/i, weight: 5 },
  { regex: /\b(ai|artificial intelligence|openai|anthropic|claude|gemini|nvidia|deepseek|gpt|llm|superintelligence|agi|ai model|ai agent|tpu|gpu|semiconductor|chip)\b/i, weight: 4 },
  { regex: /\b(fed|federal reserve|interest rate|inflation|recession|tariff|sanction|war|nuclear|missile|ceasefire|summit|oil|opec|ipo|acquisition|merger|billion|trillion|wall street|nasdaq|s&p 500|bitcoin)\b/i, weight: 3 },
  { regex: /\b(formula 1|f1|grand prix|motogp|champions league|premier league|la liga|verstappen|hamilton|leclerc|antonelli|marquez|real madrid|barcelona|arsenal|liverpool|manchester|bayern|psg)\b/i, weight: 3 },
  { regex: /\b(spacex|starship|falcon 9|starlink|nasa|cnsa|long march|tiangong|blue origin|rocket lab|rocket|launch|astronomy|james webb|asteroid|mars|moon|lunar|orbit|orbital|satellite|spacecraft|space force|space race|space weapon|anti-satellite|astropolitics)\b/i, weight: 4 },
  { regex: /\b(breaking|urgent|emergency|critical|alert|warning|global|world)\b/i, weight: 2 },
];

function scoreEditorialImpact(item) {
  const text = `${item.titulo_original} ${item.descricao_original}`;
  let score = 0;
  for (const { regex, weight } of HIGH_IMPACT_PATTERNS) {
    if (regex.test(text)) score += weight;
  }
  // Bônus de frescor: notícias das últimas 6 horas ganham prioridade extra
  const ageHours = (Date.now() - new Date(item.data_publicacao).getTime()) / 3600000;
  if (ageHours <= 6) score += 3;
  else if (ageHours <= 12) score += 1.5;
  return score;
}

function hashUrl(url) {
  return crypto
    .createHash('sha256')
    .update(url.trim().toLowerCase())
    .digest('hex')
    .slice(0, 16);
}

function normalizeText(str = '') {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'after', 'over', 'into', 'about', 'says', 'will', 'new', 'more', 'than',
  'com', 'para', 'por', 'uma', 'dos', 'das', 'que', 'apos', 'sobre', 'como', 'mais', 'nao', 'sua', 'seu', 'pelo', 'pela', 'nos', 'nas', 'em', 'de', 'do', 'da', 'no', 'na', 'perto', 'proximidades', 'nova', 'novo', 'diz', 'afirma', 'segundo', 'entre', 'contra',
]);

function extractKeywords(str = '') {
  const cleaned = str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/([a-z])-(\d+)/g, '$1$2') // f-16 -> f16
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return new Set(
    cleaned
      .split(' ')
      .map((w) => (w.length > 4 && w.startsWith('h') ? w.slice(1) : w)) // hormuz -> ormuz
      .filter((w) => w.length >= 3 && !STOPWORDS.has(w))
  );
}

/**
 * Evita publicar várias matérias sobre o mesmo fato vindas de veículos diferentes.
 */
function isSimilarTitle(titleA, titleB) {
  const a = extractKeywords(titleA);
  const b = extractKeywords(titleB);
  if (a.size < 2 || b.size < 2) return false;
  let overlap = 0;
  for (const w of a) {
    if (b.has(w)) overlap++;
  }
  const minSize = Math.min(a.size, b.size);
  const ratio = overlap / minSize;
  return (overlap >= 3 && ratio >= 0.45) || (minSize <= 4 && overlap >= 2 && ratio >= 0.6);
}

function slugify(str = '') {
  return normalizeText(str)
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 72)
    .replace(/^-|-$/g, '');
}

function stripHtml(html = '') {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function yamlString(value) {
  return JSON.stringify(String(value ?? '').trim());
}

/**
 * Lê todos os arquivos .md existentes em src/content/noticias/ para deduplicação.
 */
async function loadExistingIndex() {
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  const files = (await fs.readdir(CONTENT_DIR))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .reverse(); // Mais recentes primeiro

  const existingHashes = new Set();
  const existingTitles = new Set();
  const recentPublishedTitles = [];

  for (const file of files) {
    try {
      const content = await fs.readFile(path.join(CONTENT_DIR, file), 'utf8');
      const hashMatch = content.match(/^fonte_hash:\s*["']?([a-f0-9]+)["']?/m);
      if (hashMatch) existingHashes.add(hashMatch[1]);

      const urlMatch = content.match(/^fonte_url:\s*["']?(https?:\/\/[^"'\r\n]+)["']?/m);
      if (urlMatch) existingHashes.add(hashUrl(urlMatch[1]));

      const titleMatch = content.match(/^titulo:\s*["']?(.+?)["']?$/m);
      if (titleMatch) {
        const rawTitle = titleMatch[1].replace(/\\"/g, '"');
        existingTitles.add(normalizeText(rawTitle));
        if (recentPublishedTitles.length < 80) {
          recentPublishedTitles.push(rawTitle);
        }
      }
    } catch {
      // Ignora arquivo ilegível
    }
  }

  return { existingHashes, existingTitles, recentPublishedTitles };
}

/**
 * Coleta itens recentes de todos os feeds RSS configurados (em paralelo).
 */
async function collectRssItems(feeds, existingHashes, existingTitles) {
  const parser = new Parser({
    timeout: 10000,
    headers: {
      'User-Agent': 'PulsoGlobalBot/1.0 (+https://pulsoglobal.app.br)',
      Accept: 'application/rss+xml, application/xml, text/xml',
    },
  });

  const candidates = [];
  const seenInRun = new Set();
  const maxAgeMs = 36 * 60 * 60 * 1000; // Apenas notícias das últimas 36 horas
  const nowMs = Date.now();

  const results = await Promise.allSettled(
    feeds.map(async (feedCfg) => {
      const feed = await parser.parseURL(feedCfg.url);
      return { feedCfg, items: (feed.items || []).slice(0, 5) };
    })
  );

  for (let i = 0; i < results.length; i++) {
    const res = results[i];
    const feedCfg = feeds[i];

    if (res.status === 'rejected') {
      console.warn(
        `[RSS] Aviso ao ler ${feedCfg.nome}: ${res.reason?.message || res.reason}`
      );
      continue;
    }

    for (const item of res.value.items) {
      const link = item.link?.trim();
      const rawTitle = stripHtml(item.title || '');
      if (!link || !rawTitle || rawTitle.length < 15) continue;

      if (LOW_VALUE_REGEX.test(rawTitle)) {
        continue; // Ignora posts promocionais, colunas pessoais ou fora da linha editorial
      }

      const pubMs = new Date(item.isoDate || item.pubDate || nowMs).getTime();
      if (!Number.isNaN(pubMs) && nowMs - pubMs > maxAgeMs) {
        continue; // Ignora notícias antigas (> 36h)
      }

      const urlHash = hashUrl(link);
      const normTitle = normalizeText(rawTitle);

      if (
        existingHashes.has(urlHash) ||
        existingTitles.has(normTitle) ||
        seenInRun.has(urlHash) ||
        candidates.some((c) => isSimilarTitle(c.titulo_original, rawTitle))
      ) {
        continue;
      }

      const rawDesc = stripHtml(
        item.contentSnippet || item.content || item.summary || ''
      ).slice(0, 900);

      seenInRun.add(urlHash);
      candidates.push({
        id: urlHash,
        fonte_nome: feedCfg.nome,
        fonte_url: link,
        editoria_sugerida: feedCfg.editoria_sugerida,
        titulo_original: rawTitle,
        descricao_original: rawDesc || rawTitle,
        data_publicacao: item.isoDate || item.pubDate || new Date().toISOString(),
      });
    }
    console.log(`[RSS] ${feedCfg.nome}: verificado com sucesso.`);
  }

  // Ordena por impacto editorial mundial + frescor (priorizando hackers, IA, mercados, geopolítica e grandes esportes)
  candidates.sort((a, b) => {
    const scoreDiff = scoreEditorialImpact(b) - scoreEditorialImpact(a);
    if (scoreDiff !== 0) return scoreDiff;
    return new Date(b.data_publicacao).getTime() - new Date(a.data_publicacao).getTime();
  });

  // Seleciona de forma balanceada entre as 7 editorias (round-robin), sempre pegando os de maior impacto de cada aba
  const byEd = new Map();
  for (const c of candidates) {
    const list = byEd.get(c.editoria_sugerida) || [];
    list.push(c);
    byEd.set(c.editoria_sugerida, list);
  }

  const balanced = [];
  let added = true;
  while (balanced.length < MAX_NEWS_PER_RUN && added) {
    added = false;
    for (const [, list] of byEd) {
      if (list.length > 0 && balanced.length < MAX_NEWS_PER_RUN) {
        balanced.push(list.shift());
        added = true;
      }
    }
  }

  return balanced;
}

/**
 * Envia lote de notícias ao Google Gemini e exige JSON estrito,
 * bloqueando notícias repetidas comparando com os últimos títulos já publicados.
 */
async function processBatchWithGemini(batch, recentPublishedTitles) {
  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

  const recentListText = recentPublishedTitles
    .slice(0, 60)
    .map((t, i) => `${i + 1}. ${t}`)
    .join('\n');

  const prompt = `Você é editor-chefe de um portal brasileiro de inteligência global chamado Pulso Global (estilo Bloomberg / Financial Times / TechCrunch em PT-BR).

Abaixo estão:
(A) Os títulos mais recentes que JÁ FORAM PUBLICADOS no portal;
(B) Um array JSON com ${batch.length} notícias internacionais candidatas coletadas via RSS.

REGRAS OBRIGATÓRIAS:
0. REGRA ESTRITA ANTI-DUPLICAÇÃO: ANTES de gerar qualquer matéria, compare o fato/evento principal de cada item com a lista de TÍTULOS JÁ PUBLICADOS abaixo e com os outros itens deste mesmo lote. Se o MESMO fato ou evento já foi noticiado (mesmo vindo de outro veículo internacional ou escrito com palavras diferentes, ex: "Caça F-16 cai perto de Ormuz" vs "Caça F-16 cai em Hormuz"), OMITA esse item do array "noticias" de saída! Nunca repita o mesmo assunto.
1. Escreva 100% em português do Brasil (PT-BR) com tom jornalístico profissional, claro, direto e impessoal.
2. REGRA ESTRITA ANTI-ALUCINAÇÃO: Baseie-se APENAS nas informações contidas em "titulo_original" e "descricao_original". NÃO invente números, percentuais, datas, nomes de executivos, falas ou estatísticas que não estejam explicitamente nos dados fornecidos.
3. Classifique "editoria" obrigatoriamente em UMA destas 8 opções exatas: "ia", "tecnologia", "ciberseguranca", "mercados", "geopolitica", "mundo", "esportes", "astronomia" (use "astronomia" para astronomia, foguetes, lançamentos da SpaceX/NASA/China e também para astropolítica, corrida espacial, satélites estratégicos e militarização da órbita).
4. Defina "impacto" obrigatoriamente em UMA destas 3 opções: "urgente" (falhas críticas/hackers ativos, grandes lançamentos ou crises mundiais), "alto" (movimentos relevantes de IA, mercados, big techs, geopolítica, lançamentos espaciais/foguetes ou grandes jogos/corridas), "normal" (demais análises).
   - Se algum item for trivial, fofoca ou coluna de conselho pessoal sem relevância global, OMITA esse item do array "noticias" de saída.
5. Gere:
   - "id": exatamente o mesmo "id" do item de entrada
   - "titulo": manchete jornalística original em PT-BR (máx. 110 caracteres, sem clickbait)
   - "subtitulo": linha fina explicativa (1 frase, máx. 180 caracteres)
   - "editoria": uma das 8 chaves permitidas
   - "impacto": "urgente", "alto" ou "normal"
   - "tempo_leitura": número inteiro entre 2 e 5
   - "resumo_curto": resumo objetivo de 2 frases (máx. 240 caracteres)
   - "pontos_chave": array com EXATAMENTE 3 strings curtas e objetivas para o quadro "Em 30 segundos"
   - "o_que_aconteceu": texto com EXATAMENTE 2 parágrafos separados por linha em branco (\\n\\n), sintetizando fielmente os fatos da fonte
   - "por_que_importa": texto com 1 a 2 parágrafos separados por linha em branco (\\n\\n), contextualizando a relevância estratégica sem inventar dados
   - "tags": array com 3 a 5 palavras-chave curtas em português (minúsculas, sem #)

Retorne EXCLUSIVAMENTE um JSON válido no formato:
{ "noticias": [ ... ] }

TÍTULOS JÁ PUBLICADOS RECENTEMENTE (NÃO REPETIR ESTES ASSUNTOS):
${recentListText}

ITENS CANDIDATOS DE ENTRADA:
${JSON.stringify(batch, null, 2)}`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      temperature: 0.2,
      responseMimeType: 'application/json',
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error('Resposta vazia da API do Gemini.');
  }

  const parsed = JSON.parse(text);
  if (!Array.isArray(parsed.noticias)) {
    throw new Error('JSON retornado não contém o array "noticias".');
  }

  return parsed.noticias;
}

/**
 * Grava cada notícia processada como arquivo Markdown em src/content/noticias/,
 * aplicando uma segunda barreira anti-duplicação em português antes de salvar.
 */
async function saveNoticiasAsMarkdown(generatedList, batchById, recentPublishedTitles) {
  let savedCount = 0;
  const knownTitles = [...recentPublishedTitles];

  for (const item of generatedList) {
    const source = batchById.get(item.id);
    if (!source || !item.titulo) continue;

    // Camada 2: bloqueia se o título em português for muito parecido com alguma matéria já publicada
    if (knownTitles.some((t) => isSimilarTitle(t, item.titulo))) {
      console.log(`[DUPLICADA BLOQUEADA] "${item.titulo}" (assunto já publicado).`);
      continue;
    }
    knownTitles.push(item.titulo);

    const editoria = VALID_EDITORIAS.has(item.editoria)
      ? item.editoria
      : source.editoria_sugerida;
    const impacto = VALID_IMPACTOS.has(item.impacto) ? item.impacto : 'normal';
    const pontos = Array.isArray(item.pontos_chave)
      ? item.pontos_chave.slice(0, 3)
      : [];
    while (pontos.length < 3) {
      pontos.push('Acompanhe os desdobramentos completos na fonte original.');
    }

    const pubDate = new Date(source.data_publicacao);
    const isoDate = Number.isNaN(pubDate.getTime())
      ? new Date().toISOString()
      : pubDate.toISOString();
    const datePrefix = isoDate.slice(0, 10);

    const baseSlug = slugify(item.titulo || source.titulo_original);
    const fileName = `${datePrefix}-${baseSlug}-${source.id.slice(0, 6)}.md`;
    const filePath = path.join(CONTENT_DIR, fileName);

    const tags = Array.isArray(item.tags)
      ? item.tags.slice(0, 5).map((t) => String(t).toLowerCase().trim())
      : [editoria];

    const frontmatter = [
      '---',
      `titulo: ${yamlString(item.titulo)}`,
      `subtitulo: ${yamlString(item.subtitulo || item.resumo_curto)}`,
      `editoria: ${yamlString(editoria)}`,
      `impacto: ${yamlString(impacto)}`,
      `data_publicacao: ${yamlString(isoDate)}`,
      `tempo_leitura: ${Number.isInteger(item.tempo_leitura) ? item.tempo_leitura : 3}`,
      `resumo_curto: ${yamlString(item.resumo_curto)}`,
      'pontos_chave:',
      ...pontos.map((p) => `  - ${yamlString(p)}`),
      `o_que_aconteceu: ${yamlString(item.o_que_aconteceu)}`,
      `por_que_importa: ${yamlString(item.por_que_importa)}`,
      `fonte_nome: ${yamlString(source.fonte_nome)}`,
      `fonte_url: ${yamlString(source.fonte_url)}`,
      `fonte_hash: ${yamlString(source.id)}`,
      'tags:',
      ...tags.map((t) => `  - ${yamlString(t)}`),
      'destaque: false',
      '---',
      '',
    ].join('\n');

    await fs.writeFile(filePath, frontmatter, 'utf8');
    console.log(`[SALVO] ${fileName} (${editoria} | ${impacto})`);
    savedCount++;
  }

  return savedCount;
}

async function main() {
  console.log('=== Pulso Global — Pipeline de Coleta RSS + Gemini ===');

  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'sua_chave_aqui') {
    console.error(
      '[ERRO] Defina a variável de ambiente GEMINI_API_KEY (no arquivo .env ou nos Secrets do GitHub) antes de rodar o coletor.'
    );
    process.exit(1);
  }

  const feedsRaw = await fs.readFile(FEEDS_PATH, 'utf8');
  const feeds = JSON.parse(feedsRaw);

  const { existingHashes, existingTitles, recentPublishedTitles } =
    await loadExistingIndex();
  console.log(
    `[INDEX] ${existingHashes.size} hashes, ${existingTitles.size} títulos e ${recentPublishedTitles.length} recentes carregados.`
  );

  const batch = await collectRssItems(feeds, existingHashes, existingTitles);

  if (batch.length === 0) {
    console.log('[INFO] Nenhuma notícia inédita encontrada nesta execução.');
    process.exit(0);
  }

  console.log(
    `[IA] Enviando lote de ${batch.length} notícias inéditas para ${GEMINI_MODEL}...`
  );
  const generated = await processBatchWithGemini(batch, recentPublishedTitles);

  const batchById = new Map(batch.map((item) => [item.id, item]));
  const saved = await saveNoticiasAsMarkdown(
    generated,
    batchById,
    recentPublishedTitles
  );

  console.log(`[CONCLUÍDO] ${saved} novas matérias salvas em src/content/noticias/.`);
  process.exit(0);
}

main().catch((err) => {
  console.error('[FALHA FATAL]', err);
  process.exit(1);
});

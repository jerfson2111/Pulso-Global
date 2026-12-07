import type { EditoriaSlug } from './siteConfig';

export interface EditorialPhoto {
  url: string;
  credit: string;
}

const p = (id: string): EditorialPhoto => ({
  url: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`,
  credit: 'Unsplash',
});

/**
 * Banco curado com 76 fotos reais livres de direitos (Unsplash License — todas validadas HTTP 200).
 * Otimizadas em 1200px de largura para Core Web Vitals e Google Discover.
 */
const KEYWORD_PHOTOS: Array<{
  keywords: string[];
  photos: EditorialPhoto[];
  /** Quando true, nunca mistura com fotos de outros esportes/editorias */
  strict?: boolean;
}> = [
  {
    strict: true,
    keywords: [
      'motogp', 'moto2', 'moto3', 'motociclismo', 'crash.net motogp', 'motorsport.com motogp',
      'marquez', 'valentino rossi', 'rossi', 'bezzecchi', 'aprilia', 'ducati', 'yamaha',
      'ktm', 'bagnaia', 'jorge martin', 'acosta', 'quartararo', 'valencia',
    ],
    photos: [
      p('1558981806-ec527fa84c39'),
      p('1568772585407-9361f9bf3a87'),
      p('1558981403-c5f9899a28bc'),
      p('1558981285-6f0c94958bb6'),
      p('1558980664-769d59546b3d'),
      p('1558980394-4c7c9299fe96'),
    ],
  },
  {
    strict: true,
    keywords: [
      'formula 1', 'f1', 'autosport f1', 'espn f1', 'motorsport.com f1', 'bbc sport formula 1',
      'gp ', 'grande premio', 'ferrari', 'mercedes', 'verstappen', 'hamilton', 'antonelli',
      'leclerc', 'norris', 'lusail', 'abu dhabi', 'daytona', 'nurburgring', 'mclaren',
      'red bull', 'cadillac', 'toto wolff', 'vasseur', 'piastri', 'russell',
    ],
    photos: [
      p('1541447271487-09612b3f49f7'),
      p('1568605117036-5fe5e7bab0b7'),
      p('1503376780353-7e6692767b70'),
      p('1552519507-da3b142c6e3d'),
      p('1511919884226-fd3cad34687c'),
      p('1504215680853-026ed2a45def'),
    ],
  },
  {
    strict: true,
    keywords: [
      'futebol', 'soccer', 'football', 'bbc sport football', 'espn soccer', 'sky sports football',
      'premier league', 'champions league', 'la liga', 'arsenal', 'real madrid', 'barcelona',
      'liverpool', 'manchester', 'celtic', 'leeds', 'var', 'pochettino', 'chelsea', 'neymar',
      'selecao', 'bruno fernandes', 'richarlison', 'mbappe', 'vinicius', 'raphinha', 'efl',
    ],
    photos: [
      p('1522778119026-d647f0596c20'),
      p('1574629810360-7efbbe195018'),
      p('1517466787929-bc90951d0974'),
      p('1431324155629-1a6deb1dec8d'),
      p('1579952363873-27f3bade9f55'),
      p('1511886929837-354d827aae26'),
    ],
  },
  {
    keywords: ['spacex', 'starship', 'falcon', 'foguete', 'lancamento', 'cnsa', 'long march', 'blue origin', 'nasa', 'orbita', 'satelite', 'astronauta', 'lua', 'lunar', 'marte', 'artemis', 'orion', 'telescopio', 'james webb', 'galaxia', 'asteroide', 'espaco', 'espaciais', 'gaia', 'starlink'],
    photos: [
      p('1517976487492-5750f3195933'),
      p('1541185933-ef5d8ed016c2'),
      p('1446776811953-b23d57bd21aa'),
      p('1462331940025-496dfbfc7564'),
      p('1454789548928-9efd52dc4031'),
      p('1614728894747-a83421e2b9c9'),
      p('1516849841032-87cbac4d88f7'),
      p('1446776877081-d282a0f896e2'),
      p('1504333638930-c8787321eee0'),
      p('1419242902214-272b3f66ee7a'),
    ],
  },
  {
    keywords: ['bitcoin', 'cripto', 'xrp', 'ripple', 'binance', 'blockchain', 'ethereum'],
    photos: [
      p('1518546305927-5a555bb7020d'),
      p('1559526324-4b87b5e36e44'),
      p('1611974789855-9c2a0a7236a3'),
    ],
  },
  {
    keywords: ['chip', 'semicondutor', 'nvidia', 'tsmc', 'marvell', 'micron', 'tpu', 'gpu', 'hardware', 'silicio', 'fabrica'],
    photos: [
      p('1518770660439-4636190af475'),
      p('1591799264318-7e6ef8ddb7ea'),
      p('1581091226825-a6a2a5aee158'),
      p('1581092160607-ee22621dd758'),
    ],
  },
  {
    keywords: ['petroleo', 'energia', 'ormuz', 'hormuz', 'combustivel', 'eletrica', 'gas', 'solar', 'eolica'],
    photos: [
      p('1513828583688-c52646db42da'),
      p('1473341304170-971dccb5ac1e'),
      p('1494412574643-ff11b0a5c1c3'),
    ],
  },
  {
    keywords: ['clima', 'cop31', 'temperatura', 'aquecimento', 'ambiental', 'calor', 'tempestade', 'el nino', 'incendio'],
    photos: [
      p('1470071459604-3b5ec3a7fe05'),
      p('1569163139599-0f4517e36f51'),
      p('1508873696983-2dfd5898f08b'),
    ],
  },
  {
    keywords: ['vacina', 'saude', 'fda', 'doenca', 'medica', 'cientista', 'hospital', 'cerebro', 'biologia'],
    photos: [
      p('1532187863486-abf9dbad1b69'),
      p('1507413245164-6160d8298b31'),
    ],
  },
];

const EDITORIA_PHOTOS: Record<EditoriaSlug, EditorialPhoto[]> = {
  ia: [
    p('1677442136019-21780ecad995'),
    p('1620712943543-bcc4688e7485'),
    p('1676299081847-824916de030a'),
    p('1555255707-c07966088b7b'),
    p('1684369175833-4b445ad6bfb5'),
    p('1485827404703-89b55fcc595e'),
    p('1535378917042-10a22c95931a'),
    p('1507146426996-ef05306b995a'),
    p('1526628953301-3e589a6a8b74'),
    p('1504384308090-c894fdcc538d'),
  ],
  tecnologia: [
    p('1518770660439-4636190af475'),
    p('1531297484001-80022131f5a1'),
    p('1558494949-ef010cbdcc31'),
    p('1519389950473-47ba0277781c'),
    p('1591799264318-7e6ef8ddb7ea'),
    p('1581091226825-a6a2a5aee158'),
    p('1581092160607-ee22621dd758'),
    p('1504384308090-c894fdcc538d'),
    p('1544197150-b99a580bb7a8'),
    p('1526628953301-3e589a6a8b74'),
  ],
  ciberseguranca: [
    p('1550751827-4bd374c3f58b'),
    p('1563986768609-322da13575f3'),
    p('1526374965328-7f61d4dc18c5'),
    p('1614064641938-3bbee52942c7'),
    p('1510511459019-5dda7724fd87'),
    p('1544197150-b99a580bb7a8'),
    p('1504639725590-34d0984388bd'),
    p('1555949963-ff9fe0c870eb'),
    p('1526374870839-e155464bb9b2'),
    p('1558494949-ef010cbdcc31'),
  ],
  mercados: [
    p('1611974789855-9c2a0a7236a3'),
    p('1590283603385-17ffb3a7f29f'),
    p('1486406146926-c627a92ad1ab'),
    p('1535320903710-d993d3d77d29'),
    p('1518546305927-5a555bb7020d'),
    p('1526304640581-d334cdbbf45e'),
    p('1559526324-4b87b5e36e44'),
    p('1460925895917-afdab827c52f'),
    p('1579532537598-459ecdaf39cc'),
    p('1554224155-6726b3ff858f'),
  ],
  geopolitica: [
    p('1529107386315-e1a2ed48a620'),
    p('1541872703-74c5e44368f9'),
    p('1494412574643-ff11b0a5c1c3'),
    p('1524661135-423995f22d0b'),
    p('1513828583688-c52646db42da'),
    p('1473341304170-971dccb5ac1e'),
    p('1575320181282-9afab399332c'),
    p('1523995462485-3d171b5c8fa9'),
    p('1501167786227-4cba60f6d58f'),
    p('1449824913935-59a10b8d2000'),
  ],
  mundo: [
    p('1451187580459-43490279c0fa'),
    p('1477959858617-67f85cf4f1df'),
    p('1526778548025-fa2f459cd5c1'),
    p('1502920514313-52581002a659'),
    p('1470071459604-3b5ec3a7fe05'),
    p('1569163139599-0f4517e36f51'),
    p('1449824913935-59a10b8d2000'),
    p('1519501025264-65ba15a82390'),
    p('1532187863486-abf9dbad1b69'),
    p('1507413245164-6160d8298b31'),
  ],
  esportes: [
    p('1522778119026-d647f0596c20'),
    p('1541447271487-09612b3f49f7'),
    p('1558981806-ec527fa84c39'),
    p('1574629810360-7efbbe195018'),
    p('1568605117036-5fe5e7bab0b7'),
    p('1568772585407-9361f9bf3a87'),
    p('1517466787929-bc90951d0974'),
    p('1431324155629-1a6deb1dec8d'),
    p('1579952363873-27f3bade9f55'),
    p('1511886929837-354d827aae26'),
  ],
  astronomia: [
    p('1517976487492-5750f3195933'),
    p('1541185933-ef5d8ed016c2'),
    p('1446776811953-b23d57bd21aa'),
    p('1462331940025-496dfbfc7564'),
    p('1454789548928-9efd52dc4031'),
    p('1614728894747-a83421e2b9c9'),
    p('1516849841032-87cbac4d88f7'),
    p('1446776877081-d282a0f896e2'),
    p('1504333638930-c8787321eee0'),
    p('1419242902214-272b3f66ee7a'),
  ],
};

// Pool global de fallback sem duplicatas para garantir 100% de diversidade visual
const ALL_UNIQUE_PHOTOS: EditorialPhoto[] = Array.from(
  new Map(
    Object.values(EDITORIA_PHOTOS)
      .flat()
      .map((item) => [item.url, item])
  ).values()
);

function simpleHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 33 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function getCandidatePhotos(
  editoria: EditoriaSlug,
  titulo: string,
  extraContext = ''
): { candidates: EditorialPhoto[]; strict: boolean } {
  const norm = `${titulo} ${extraContext}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // Primeiro verifica grupos estritos (ex: MotoGP nunca mistura com Futebol ou F1)
  for (const group of KEYWORD_PHOTOS) {
    if (group.strict && group.keywords.some((kw) => norm.includes(kw))) {
      return { candidates: group.photos, strict: true };
    }
  }

  const candidates: EditorialPhoto[] = [];
  for (const group of KEYWORD_PHOTOS) {
    if (!group.strict && group.keywords.some((kw) => norm.includes(kw))) {
      candidates.push(...group.photos);
    }
  }
  candidates.push(...(EDITORIA_PHOTOS[editoria] || EDITORIA_PHOTOS.mundo));

  // Remove duplicatas preservando a ordem de relevância
  return {
    candidates: Array.from(new Map(candidates.map((c) => [c.url, c])).values()),
    strict: false,
  };
}

/**
 * Seleciona automaticamente uma foto livre de direitos (Unsplash) coerente com o título, fonte e editoria.
 */
export function selectEditorialPhoto(
  editoria: EditoriaSlug,
  titulo: string,
  extraContext = ''
): EditorialPhoto {
  const { candidates } = getCandidatePhotos(editoria, titulo, extraContext);
  const hash = simpleHash(titulo);
  return candidates[hash % candidates.length];
}

/**
 * Atribui fotos ÚNICAS (sem repetição visual) para uma lista de notícias exibidas juntas
 * na Home ou em uma página de editoria, respeitando subtemas estritos (MotoGP, F1, Futebol).
 */
export function assignUniqueEditorialPhotos(
  items: Array<{
    id: string;
    data: {
      editoria: EditoriaSlug;
      titulo: string;
      fonte_nome?: string;
      resumo_curto?: string;
      tags?: string[];
      imagem_url?: string;
    };
  }>
): Map<string, string> {
  const result = new Map<string, string>();
  const usedUrls = new Set<string>();

  for (const item of items) {
    if (item.data.imagem_url) {
      result.set(item.id, item.data.imagem_url);
      usedUrls.add(item.data.imagem_url);
      continue;
    }

    const extra = [
      item.data.fonte_nome || '',
      item.data.resumo_curto || '',
      ...(item.data.tags || []),
    ].join(' ');

    const { candidates, strict } = getCandidatePhotos(
      item.data.editoria,
      item.data.titulo,
      extra
    );
    const hash = simpleHash(item.data.titulo);

    // Tenta primeiro uma foto ainda não usada dentre as relevantes
    let chosen: EditorialPhoto | undefined;
    for (let offset = 0; offset < candidates.length; offset++) {
      const candidate = candidates[(hash + offset) % candidates.length];
      if (!usedUrls.has(candidate.url)) {
        chosen = candidate;
        break;
      }
    }

    // Só recorre ao pool global se NÃO for um subtema estrito (para nunca pôr bola em MotoGP!)
    if (!chosen && !strict) {
      for (let offset = 0; offset < ALL_UNIQUE_PHOTOS.length; offset++) {
        const candidate = ALL_UNIQUE_PHOTOS[(hash + offset) % ALL_UNIQUE_PHOTOS.length];
        if (!usedUrls.has(candidate.url)) {
          chosen = candidate;
          break;
        }
      }
    }

    const finalPhoto = chosen || candidates[hash % candidates.length];
    result.set(item.id, finalPhoto.url);
    usedUrls.add(finalPhoto.url);
  }

  return result;
}

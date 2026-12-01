import type { EditoriaSlug } from './siteConfig';

export interface EditorialPhoto {
  url: string;
  credit: string;
}

/**
 * Banco curado de fotos reais livres de direitos (Unsplash License — uso comercial permitido).
 * Todas otimizadas em 1200px de largura para alta performance e Google Discover.
 */
const KEYWORD_PHOTOS: Array<{ keywords: string[]; photos: EditorialPhoto[] }> = [
  {
    keywords: ['formula 1', 'f1', 'gp ', 'grande premio', 'ferrari', 'mercedes', 'verstappen', 'hamilton', 'antonelli', 'leclerc', 'norris', 'lusail', 'catar'],
    photos: [
      { url: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    ],
  },
  {
    keywords: ['motogp', 'moto ', 'marquez', 'bezzecchi', 'aprilia', 'ducati', 'acosta', 'valencia', 'sprint'],
    photos: [
      { url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    ],
  },
  {
    keywords: ['futebol', 'premier league', 'champions', 'la liga', 'arsenal', 'real madrid', 'barcelona', 'liverpool', 'manchester', 'celtic', 'leeds', 'var', 'pochettino'],
    photos: [
      { url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    ],
  },
  {
    keywords: ['spacex', 'starship', 'falcon', 'foguete', 'lancamento', 'cnsa', 'long march', 'blue origin', 'nasa', 'orbita', 'satelite', 'astronauta', 'lua', 'marte', 'telescopio', 'james webb', 'galaxia', 'asteroide', 'espaco', 'espaciais'],
    photos: [
      { url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    ],
  },
  {
    keywords: ['chip', 'semicondutor', 'nvidia', 'marvell', 'micron', 'tpu', 'gpu', 'hardware', 'silicio'],
    photos: [
      { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    ],
  },
  {
    keywords: ['petroleo', 'energia', 'ormuz', 'combustivel', 'eletrica', 'gas'],
    photos: [
      { url: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    ],
  },
  {
    keywords: ['clima', 'cop31', 'temperatura', 'aquecimento', 'ambiental', 'onu'],
    photos: [
      { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
      { url: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    ],
  },
];

const EDITORIA_PHOTOS: Record<EditoriaSlug, EditorialPhoto[]> = {
  ia: [
    { url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
  tecnologia: [
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
  ciberseguranca: [
    { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
  mercados: [
    { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
  geopolitica: [
    { url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
  mundo: [
    { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1502920514313-52581002a659?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
  esportes: [
    { url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
  astronomia: [
    { url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
    { url: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=1200&q=80', credit: 'Unsplash' },
  ],
};

function simpleHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 33 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

/**
 * Seleciona automaticamente uma foto livre de direitos (Unsplash) coerente com o título e editoria.
 * Usa hash determinístico do título para variar as fotos entre matérias da mesma aba.
 */
export function selectEditorialPhoto(
  editoria: EditoriaSlug,
  titulo: string
): EditorialPhoto {
  const norm = titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  const hash = simpleHash(norm);

  for (const group of KEYWORD_PHOTOS) {
    if (group.keywords.some((kw) => norm.includes(kw))) {
      return group.photos[hash % group.photos.length];
    }
  }

  const list = EDITORIA_PHOTOS[editoria] || EDITORIA_PHOTOS.mundo;
  return list[hash % list.length];
}

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    titulo: z.string().min(10),
    subtitulo: z.string().min(10),
    editoria: z.enum([
      'ia',
      'tecnologia',
      'ciberseguranca',
      'mercados',
      'geopolitica',
      'mundo',
      'esportes',
      'astronomia',
    ]),
    impacto: z.enum(['urgente', 'alto', 'normal']).default('normal'),
    data_publicacao: z.coerce.date(),
    tempo_leitura: z.number().int().min(1).max(30).default(3),
    resumo_curto: z.string().min(20),
    pontos_chave: z.array(z.string()).length(3),
    o_que_aconteceu: z.string().min(40),
    por_que_importa: z.string().min(30),
    fonte_nome: z.string().min(2),
    fonte_url: z.string().url(),
    fonte_hash: z.string().optional(),
    /** Opcional: URL de imagem livre de direitos (ex: Unsplash/Pexels). Nunca fazer scraping de veículos de notícias. */
    imagem_url: z.string().url().optional(),
    imagem_credito: z.string().optional(),
    tags: z.array(z.string()).default([]),
    destaque: z.boolean().default(false),
  }),
});

export const collections = { noticias };

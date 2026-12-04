import type { APIRoute } from 'astro';
import { BUILD_VERSION } from '../utils/buildVersion';

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify({
      version: BUILD_VERSION,
      builtAt: new Date(Number(BUILD_VERSION)).toISOString(),
    }),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    }
  );
};
